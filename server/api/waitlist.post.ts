import { getWaitlistCollection } from '../utils/mongodb'
import { checkRateLimit, isValidEmail, normalizeEmail } from '../utils/waitlist'
import type { WaitlistInsert } from '../types/waitlist'
import { WAITLIST_CODES } from '../../shared/waitlist'

function isDuplicateKeyError(error: unknown) {
  if (!error || typeof error !== 'object') return false
  const code = 'code' in error ? Number((error as { code?: number }).code) : NaN
  if (code === 11000) return true
  const message = error instanceof Error ? error.message : String(error)
  return /duplicate key|E11000/i.test(message)
}

function fail(event: Parameters<typeof setResponseStatus>[0], statusCode: number, code: string, message: string) {
  setResponseStatus(event, statusCode)
  return {
    success: false as const,
    code,
    message,
  }
}

async function getTotalRegistrations() {
  const collection = await getWaitlistCollection()
  return collection.countDocuments()
}

export default defineEventHandler(async (event) => {
  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  const limited = checkRateLimit(`waitlist:post:${ip}`)

  if (!limited.ok) {
    setResponseHeader(event, 'Retry-After', String(Math.ceil((limited.retryAfterMs || 60_000) / 1000)))
    return fail(event, 429, WAITLIST_CODES.RATE_LIMITED, 'Easy there! Please wait a moment before trying again.')
  }

  const body = await readBody<{
    email?: string
    consent?: boolean
    source?: string
    website?: string
  }>(event)

  // Honeypot: bots often fill hidden fields — pretend success without writing
  if (body?.website) {
    const total = await getTotalRegistrations()
    return {
      success: true,
      code: WAITLIST_CODES.JOINED,
      total,
    }
  }

  if (!body?.consent) {
    return fail(event, 400, WAITLIST_CODES.CONSENT_REQUIRED, 'Consent is required to join the waitlist.')
  }

  const rawEmail = typeof body.email === 'string' ? body.email : ''
  const email = normalizeEmail(rawEmail)

  if (!email) {
    return fail(event, 400, WAITLIST_CODES.EMPTY_EMAIL, 'Please enter your email address.')
  }

  if (!isValidEmail(email)) {
    return fail(event, 400, WAITLIST_CODES.INVALID_EMAIL, 'Please enter a valid email address.')
  }

  const signupSource = (body.source || 'landing_page').slice(0, 64)
  const now = new Date()

  const insertDoc: WaitlistInsert = {
    email,
    signupSource,
    consentGiven: true,
    consentTimestamp: now,
    createdAt: now,
    updatedAt: now,
  }

  try {
    const collection = await getWaitlistCollection()
    const result = await collection.updateOne(
      { email },
      { $setOnInsert: insertDoc },
      { upsert: true },
    )

    const alreadyRegistered = result.upsertedCount === 0
    const total = await collection.countDocuments()

    return {
      success: true,
      code: alreadyRegistered ? WAITLIST_CODES.ALREADY_REGISTERED : WAITLIST_CODES.JOINED,
      total,
    }
  }
  catch (error: unknown) {
    if (isDuplicateKeyError(error)) {
      const total = await getTotalRegistrations()
      return {
        success: true,
        code: WAITLIST_CODES.ALREADY_REGISTERED,
        total,
      }
    }

    if (error && typeof error === 'object' && 'statusCode' in error) {
      const statusCode = Number((error as { statusCode?: number }).statusCode) || 500
      if (statusCode === 503) {
        return fail(event, 503, WAITLIST_CODES.SERVER_ERROR, 'Something went wrong on our end. Please try again shortly.')
      }
    }

    console.error('[waitlist] signup failed', error)
    return fail(event, 500, WAITLIST_CODES.SERVER_ERROR, 'Something went wrong on our end. Please try again shortly.')
  }
})
