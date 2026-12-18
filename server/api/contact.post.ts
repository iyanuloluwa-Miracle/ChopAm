import { createHash } from 'node:crypto'
import {
  CONTACT_SUBJECTS,
  MESSAGE_MAX_LENGTH,
  MESSAGE_MIN_LENGTH,
} from '../../shared/contact'
import type { ContactMessageInsert } from '../types/contact'
import { getContactMessagesCollection } from '../utils/mongodb'
import { checkRateLimit, isValidEmail, normalizeEmail } from '../utils/waitlist'

const recentSubmissions = new Map<string, number>()
const DUPLICATE_WINDOW_MS = 2 * 60_000

function fingerprint(email: string, subject: string, message: string) {
  return createHash('sha256')
    .update(`${email}|${subject}|${message}`)
    .digest('hex')
}

function pruneRecent(now: number) {
  for (const [key, expiresAt] of recentSubmissions) {
    if (expiresAt <= now) recentSubmissions.delete(key)
  }
}

async function maybeNotifyAdmin(payload: {
  fullName: string
  email: string
  subject: string
  message: string
}) {
  const config = useRuntimeConfig()
  const webhook = String(
    config.contactNotifyWebhook || process.env.CONTACT_NOTIFY_WEBHOOK || '',
  ).trim()
  if (!webhook) return

  try {
    await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: `New ChopAm contact message from ${payload.fullName} <${payload.email}>\nSubject: ${payload.subject}\n\n${payload.message}`,
      }),
    })
  }
  catch (error) {
    console.error('[contact] notify webhook failed', error)
  }
}

export default defineEventHandler(async (event) => {
  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  const limited = checkRateLimit(`contact:post:${ip}`, 5, 60_000)

  if (!limited.ok) {
    throw createError({
      statusCode: 429,
      statusMessage: 'Too many requests. Please try again shortly.',
    })
  }

  const body = await readBody<{
    fullName?: string
    email?: string
    subject?: string
    message?: string
    website?: string
  }>(event)

  // Honeypot
  if (body?.website) {
    return {
      success: true,
      message: 'Message Received! 🎉',
    }
  }

  const fullName = String(body?.fullName || '').trim().replace(/\s+/g, ' ')
  const email = normalizeEmail(body?.email || '')
  const subject = String(body?.subject || '').trim()
  const message = String(body?.message || '').trim()

  if (!fullName || fullName.length < 2) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please enter your name.',
    })
  }

  if (fullName.length > 120) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please enter a shorter name.',
    })
  }

  if (!isValidEmail(email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please enter a valid email address.',
    })
  }

  if (!(CONTACT_SUBJECTS as readonly string[]).includes(subject)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please select a valid subject.',
    })
  }

  if (message.length < MESSAGE_MIN_LENGTH) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please tell us a little more.',
    })
  }

  if (message.length > MESSAGE_MAX_LENGTH) {
    throw createError({
      statusCode: 400,
      statusMessage: `Please keep your message under ${MESSAGE_MAX_LENGTH} characters.`,
    })
  }

  const now = Date.now()
  pruneRecent(now)
  const key = fingerprint(email, subject, message)
  if (recentSubmissions.has(key)) {
    return {
      success: true,
      message: 'Message Received! 🎉',
      duplicate: true,
    }
  }

  const stamp = new Date()
  const doc: ContactMessageInsert = {
    fullName,
    email,
    subject,
    message,
    status: 'unread',
    createdAt: stamp,
    updatedAt: stamp,
  }

  try {
    const collection = await getContactMessagesCollection()
    await collection.insertOne(doc)
    recentSubmissions.set(key, now + DUPLICATE_WINDOW_MS)
    void maybeNotifyAdmin({ fullName, email, subject, message })

    return {
      success: true,
      message: 'Message Received! 🎉',
    }
  }
  catch (error: unknown) {
    if (error && typeof error === 'object' && 'statusCode' in error) {
      throw error
    }

    console.error('[contact] insert failed', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Something went wrong. Please try again.',
    })
  }
})
