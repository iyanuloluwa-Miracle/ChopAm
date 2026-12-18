const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase()
}

export function isValidEmail(email: string) {
  if (!email || email.length > 254) return false
  return EMAIL_REGEX.test(email)
}

/** Simple in-memory rate limit: max N requests per IP per window. */
const hits = new Map<string, { count: number, resetAt: number }>()

export function checkRateLimit(key: string, limit = 8, windowMs = 60_000) {
  const now = Date.now()
  const entry = hits.get(key)

  if (!entry || now > entry.resetAt) {
    hits.set(key, { count: 1, resetAt: now + windowMs })
    return { ok: true as const }
  }

  if (entry.count >= limit) {
    return {
      ok: false as const,
      retryAfterMs: Math.max(0, entry.resetAt - now),
    }
  }

  entry.count += 1
  return { ok: true as const }
}
