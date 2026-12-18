import { getWaitlistCollection } from '../utils/mongodb'
import { checkRateLimit, isValidEmail, normalizeEmail } from '../utils/waitlist'
import type { WaitlistInsert } from '../types/waitlist'

function isDuplicateKeyError(error: unknown) {
  if (!error || typeof error !== 'object') return false
  const code = 'code' in error ? Number((error as { code?: number }).code) : NaN
  if (code === 11000) return true
  const message = error instanceof Error ? error.message : String(error)
  return /duplicate key|E11000/i.test(message)
}

async function getTotalRegistrations() {
  const collection = await getWaitlistCollection()
  return collection.countDocuments()
}

export default defineEventHandler(async (event) => {
  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  const limited = checkRateLimit(`waitlist:post:${ip}`)

  if (!limited.ok) {
    throw createError({
      statusCode: 429,
      statusMessage: 'Too many requests. Please try again shortly.',
    })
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
      message: 'You don enter! 🎉',
      total,
      alreadyRegistered: false,
    }
  }

  if (!body?.consent) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Consent is required to join the waitlist.',
    })
  }

  const email = normalizeEmail(body.email || '')

  if (!isValidEmail(email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please enter a valid email address.',
    })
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
      message: alreadyRegistered
        ? 'You are already on the ChopAm waitlist. We will keep you posted!'
        : 'You don enter! 🎉',
      total,
      alreadyRegistered,
    }
  }
  catch (error: unknown) {
    if (error && typeof error === 'object' && 'statusCode' in error) {
      throw error
    }

    if (isDuplicateKeyError(error)) {
      const total = await getTotalRegistrations()
      return {
        success: true,
        message: 'You are already on the ChopAm waitlist. We will keep you posted!',
        total,
        alreadyRegistered: true,
      }
    }

    console.error('[waitlist] signup failed', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Something went wrong. Please try again.',
    })
  }
})
