import { getWaitlistCollection } from '../../utils/mongodb'
import { checkRateLimit } from '../../utils/waitlist'

export default defineEventHandler(async (event) => {
  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  const limited = checkRateLimit(`waitlist:count:${ip}`, 60, 60_000)

  if (!limited.ok) {
    throw createError({
      statusCode: 429,
      statusMessage: 'Too many requests. Please try again shortly.',
    })
  }

  try {
    const collection = await getWaitlistCollection()
    const total = await collection.countDocuments()

    return {
      success: true,
      total,
    }
  }
  catch (error: unknown) {
    if (error && typeof error === 'object' && 'statusCode' in error) {
      throw error
    }

    const statusMessage = error && typeof error === 'object' && 'statusMessage' in error
      ? String((error as { statusMessage: string }).statusMessage)
      : 'Something went wrong. Please try again.'

    if (/MONGODB_URI|not configured/i.test(statusMessage)) {
      throw createError({
        statusCode: 503,
        statusMessage: 'Database is not configured. Set MONGODB_URI in your environment.',
      })
    }

    console.error('[waitlist] count failed', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Something went wrong. Please try again.',
    })
  }
})
