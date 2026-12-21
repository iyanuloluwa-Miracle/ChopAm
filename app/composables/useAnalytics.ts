export const ANALYTICS_CONSENT_KEY = 'chopam-analytics-consent'
export const ANALYTICS_UTM_KEY = 'chopam-analytics-utm'

export const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
] as const

export type AnalyticsConsent = 'unknown' | 'granted' | 'denied'

export type AnalyticsEventName =
  | 'page_view'
  | 'waitlist_cta_click'
  | 'waitlist_form_start'
  | 'waitlist_submit'
  | 'waitlist_signup_success'
  | 'waitlist_duplicate'
  | 'waitlist_signup_error'
  | 'share_click'
  | 'faq_expand'
  | 'contact_click'
  | 'scroll_depth'

export type AnalyticsParams = Record<string, string | number | boolean | undefined>

type AnalyticsDebugEvent = {
  name: AnalyticsEventName
  params: AnalyticsParams
  sent: boolean
  at: number
}

const BLOCKED_PARAM_KEYS = /email|phone|mobile|password|full.?name|first.?name|last.?name|message/i
const EMAIL_VALUE = /[^\s@]+@[^\s@]+\.[^\s@]+/
const GA_ID_PATTERN = /^G-[A-Z0-9]+$/i
const ONCE_EVENTS = new Set<AnalyticsEventName>([
  'page_view',
  'waitlist_form_start',
  'waitlist_signup_success',
])

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    __chopamAnalyticsEvents?: AnalyticsDebugEvent[]
  }
}

function canUseDom() {
  return import.meta.client && typeof window !== 'undefined'
}

function readStoredConsent(): AnalyticsConsent {
  if (!canUseDom()) return 'unknown'
  try {
    const value = window.localStorage.getItem(ANALYTICS_CONSENT_KEY)
    if (value === 'granted' || value === 'denied') return value
  }
  catch {
    // Storage can be blocked; treat as undecided.
  }
  return 'unknown'
}

function writeStoredConsent(value: Exclude<AnalyticsConsent, 'unknown'>) {
  if (!canUseDom()) return
  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, value)
  }
  catch {
    // Ignore storage failures; in-memory consent still applies for this visit.
  }
}

function sanitizeParams(params: AnalyticsParams = {}) {
  const clean: AnalyticsParams = {}

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue
    if (BLOCKED_PARAM_KEYS.test(key)) continue

    if (typeof value === 'string') {
      if (EMAIL_VALUE.test(value)) continue
      clean[key] = value.slice(0, 120)
      continue
    }

    clean[key] = value
  }

  return clean
}

function readUtmParams() {
  if (!canUseDom()) return {} as AnalyticsParams

  const fromUrl: AnalyticsParams = {}
  const search = new URLSearchParams(window.location.search)

  for (const key of UTM_KEYS) {
    const value = search.get(key)?.trim()
    if (value) fromUrl[key] = value.slice(0, 120)
  }

  if (Object.keys(fromUrl).length) {
    try {
      window.sessionStorage.setItem(ANALYTICS_UTM_KEY, JSON.stringify(fromUrl))
    }
    catch {
      // Session storage is optional.
    }
    return fromUrl
  }

  try {
    const stored = window.sessionStorage.getItem(ANALYTICS_UTM_KEY)
    if (!stored) return {}
    const parsed = JSON.parse(stored) as AnalyticsParams
    return sanitizeParams(parsed)
  }
  catch {
    return {}
  }
}

function measurementId() {
  const config = useRuntimeConfig()
  const id = String(config.public.gaMeasurementId || '').trim()
  return GA_ID_PATTERN.test(id) ? id : ''
}

function isLocalHost() {
  if (!canUseDom()) return true
  return ['localhost', '127.0.0.1'].includes(window.location.hostname)
}

function shouldSendRemotely() {
  return canUseDom() && !import.meta.dev && !isLocalHost()
}

export function useAnalytics() {
  const consent = useState<AnalyticsConsent>('analytics-consent', () => 'unknown')
  const bannerOpen = useState<boolean>('analytics-banner-open', () => false)
  const ready = useState<boolean>('analytics-ready', () => false)
  const gaLoaded = useState<boolean>('analytics-ga-loaded', () => false)
  const vercelLoaded = useState<boolean>('analytics-vercel-loaded', () => false)
  const onceKeys = useState<string[]>('analytics-once-keys', () => [])

  function recordDebug(event: AnalyticsDebugEvent) {
    if (!canUseDom()) return
    window.__chopamAnalyticsEvents = window.__chopamAnalyticsEvents || []
    window.__chopamAnalyticsEvents.push(event)
  }

  function rememberOnce(key: string) {
    if (onceKeys.value.includes(key)) return false
    onceKeys.value = [...onceKeys.value, key]
    return true
  }

  function ensureGtag() {
    if (!canUseDom()) return
    window.dataLayer = window.dataLayer || []
    if (!window.gtag) {
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args)
      }
    }
  }

  async function loadGoogleAnalytics() {
    if (!shouldSendRemotely() || gaLoaded.value || consent.value !== 'granted') return

    const id = measurementId()
    if (!id) return

    ensureGtag()
    window.gtag?.('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
      wait_for_update: 500,
    })
    window.gtag?.('consent', 'update', {
      analytics_storage: 'granted',
    })

    if (!document.getElementById('chopam-gtag')) {
      await new Promise<void>((resolve, reject) => {
        const script = document.createElement('script')
        script.id = 'chopam-gtag'
        script.async = true
        script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
        script.onload = () => resolve()
        script.onerror = () => reject(new Error('Unable to load Google Analytics'))
        document.head.appendChild(script)
      }).catch(() => undefined)
    }

    window.gtag?.('js', new Date())
    window.gtag?.('config', id, {
      send_page_view: false,
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    })

    gaLoaded.value = true
  }

  async function loadVercelAnalytics() {
    if (!shouldSendRemotely() || vercelLoaded.value || consent.value !== 'granted') return

    try {
      const analytics = await import('@vercel/analytics/nuxt/runtime')
      analytics.injectAnalytics({
        mode: 'production',
        beforeSend(event) {
          if (consent.value !== 'granted') return null
          if (EMAIL_VALUE.test(event.url)) {
            return { ...event, url: event.url.replace(EMAIL_VALUE, '[redacted]') }
          }
          return event
        },
      })
      vercelLoaded.value = true
    }
    catch {
      // Vercel Analytics is optional outside a Vercel deployment.
    }
  }

  async function enableTracking() {
    if (consent.value !== 'granted') return
    await Promise.all([loadGoogleAnalytics(), loadVercelAnalytics()])
    ready.value = true
  }

  function captureCampaignParams() {
    return readUtmParams()
  }

  function track(name: AnalyticsEventName, params: AnalyticsParams = {}, options?: { onceKey?: string }) {
    if (!canUseDom()) return

    const onceKey = options?.onceKey || (ONCE_EVENTS.has(name) ? name : '')
    if (onceKey && !rememberOnce(onceKey)) return

    const payload = sanitizeParams({
      ...captureCampaignParams(),
      ...params,
    })

    const allowed = consent.value === 'granted' && shouldSendRemotely()
    recordDebug({ name, params: payload, sent: allowed, at: Date.now() })

    if (!allowed) return

    if (gaLoaded.value && window.gtag) {
      if (name === 'page_view') {
        window.gtag('event', 'page_view', {
          page_title: document.title,
          page_location: window.location.href,
          page_path: window.location.pathname,
          ...payload,
        })
      }
      else {
        window.gtag('event', name, payload)
      }
    }

    if (vercelLoaded.value && name !== 'page_view') {
      void import('@vercel/analytics/nuxt/runtime').then(({ track: vercelTrack }) => {
        vercelTrack(name, payload as Record<string, string | number | boolean | null>)
      }).catch(() => undefined)
    }
  }

  function trackPageView() {
    track('page_view', {
      page_path: canUseDom() ? window.location.pathname : '/',
    }, { onceKey: 'page_view' })
  }

  async function setConsent(next: Exclude<AnalyticsConsent, 'unknown'>) {
    consent.value = next
    writeStoredConsent(next)
    bannerOpen.value = false

    if (next === 'granted') {
      await enableTracking()
      trackPageView()
      return
    }

    if (canUseDom() && window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      })
    }
  }

  function openPreferences() {
    bannerOpen.value = true
  }

  async function init() {
    if (!canUseDom()) return

    captureCampaignParams()

    if (consent.value === 'unknown') {
      consent.value = readStoredConsent()
    }

    bannerOpen.value = consent.value === 'unknown'

    if (consent.value === 'granted') {
      await enableTracking()
      trackPageView()
    }
  }

  return {
    consent,
    bannerOpen,
    ready,
    init,
    track,
    trackPageView,
    setConsent,
    openPreferences,
    captureCampaignParams,
  }
}
