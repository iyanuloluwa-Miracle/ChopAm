import { WAITLIST_CODES, type WaitlistSuccessResponse } from '../../shared/waitlist'

export type WaitlistCountResponse = {
  success?: boolean
  total: number
  count?: number
}

const POLL_MS = 30_000
const SIGNUP_TIMEOUT_MS = 12_000

function readTotal(data: { total?: number, count?: number }) {
  const value = typeof data.total === 'number' ? data.total : data.count
  return Math.max(0, Number(value) || 0)
}

export function useWaitlist() {
  const count = useState<number>('waitlist-count', () => 0)
  const loadingCount = useState<boolean>('waitlist-count-loading', () => false)
  const countError = useState<string | null>('waitlist-count-error', () => null)
  const hasFetched = useState<boolean>('waitlist-count-fetched', () => false)
  const polling = useState<boolean>('waitlist-polling', () => false)
  const countRequest = useState<Promise<void> | null>('waitlist-count-request', () => null)

  async function fetchCount() {
    if (countRequest.value) {
      return countRequest.value
    }

    loadingCount.value = true
    countError.value = null

    countRequest.value = (async () => {
      try {
        const data = await $fetch<WaitlistCountResponse>('/api/waitlist/count')
        count.value = readTotal(data)
        hasFetched.value = true
      }
      catch (error: unknown) {
        const err = error as { statusCode?: number, data?: { statusMessage?: string, statusCode?: number } }
        const message = String(err?.data?.statusMessage || '')
        const statusCode = err?.statusCode || err?.data?.statusCode

        if (!hasFetched.value && (statusCode === 503 || /MONGODB_URI|DATABASE_URL|not configured/i.test(message))) {
          count.value = 0
          hasFetched.value = true
        }

        countError.value = message || 'Unable to load waitlist count.'
      }
      finally {
        loadingCount.value = false
        countRequest.value = null
      }
    })()

    return countRequest.value
  }

  function setCount(next: number) {
    count.value = Math.max(0, next)
    hasFetched.value = true
  }

  function formatCount(value = count.value) {
    return new Intl.NumberFormat('en-US').format(value)
  }

  function startPolling() {
    if (!import.meta.client || polling.value) return
    polling.value = true

    const timer = window.setInterval(() => {
      void fetchCount()
    }, POLL_MS)

    ;(window as Window & { __chopamWaitlistPoll?: number }).__chopamWaitlistPoll = timer
  }

  function stopPolling() {
    if (!import.meta.client) return
    const w = window as Window & { __chopamWaitlistPoll?: number }
    if (w.__chopamWaitlistPoll) {
      clearInterval(w.__chopamWaitlistPoll)
      w.__chopamWaitlistPoll = undefined
    }
    polling.value = false
  }

  async function joinWaitlist(payload: {
    email: string
    consent: boolean
    source?: string
    website?: string
  }) {
    const data = await $fetch<WaitlistSuccessResponse>('/api/waitlist', {
      method: 'POST',
      timeout: SIGNUP_TIMEOUT_MS,
      body: {
        email: payload.email,
        consent: payload.consent,
        source: payload.source || 'landing_page',
        website: payload.website || '',
      },
    })

    if (typeof data?.total === 'number') {
      setCount(readTotal(data))
    }

    return data
  }

  return {
    count,
    loadingCount,
    countError,
    hasFetched,
    fetchCount,
    setCount,
    formatCount,
    joinWaitlist,
    startPolling,
    stopPolling,
    codes: WAITLIST_CODES,
  }
}
