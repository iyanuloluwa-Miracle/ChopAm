export default defineNuxtPlugin(() => {
  const analytics = useAnalytics()
  const firedScroll = new Set<number>()
  let formStarted = false

  function scrollPercent() {
    const doc = document.documentElement
    const scrollable = Math.max(doc.scrollHeight - window.innerHeight, 1)
    return Math.min(100, Math.round(((window.scrollY || doc.scrollTop) / scrollable) * 100))
  }

  function onScroll() {
    const percent = scrollPercent()
    for (const mark of [25, 50, 75, 100]) {
      if (percent >= mark && !firedScroll.has(mark)) {
        firedScroll.add(mark)
        analytics.track('scroll_depth', { percent: mark }, { onceKey: `scroll_depth:${mark}` })
      }
    }
  }

  function ctaLocation(target: HTMLElement) {
    const explicit = target.closest<HTMLElement>('[data-cta-location]')
    if (explicit?.dataset.ctaLocation) return explicit.dataset.ctaLocation

    const link = target.closest<HTMLAnchorElement>('a[href*="join-waitlist"]')
    if (!link) return ''

    if (link.closest('header')) return 'navbar'
    if (link.closest('footer')) return 'footer'
    if (link.closest('#faq')) return 'faq'
    if (link.closest('#features')) return 'features'
    return 'page'
  }

  function onClick(event: MouseEvent) {
    const target = event.target as HTMLElement | null
    if (!target) return

    const location = ctaLocation(target)
    if (location) {
      analytics.track('waitlist_cta_click', { cta_location: location })
    }

    const share = target.closest<HTMLElement>('[data-share-channel]')
    if (share?.dataset.shareChannel) {
      analytics.track('share_click', { channel: share.dataset.shareChannel })
    }

    const contact = target.closest<HTMLElement>('[data-contact-channel]')
    if (contact?.dataset.contactChannel) {
      analytics.track('contact_click', { channel: contact.dataset.contactChannel })
    }
  }

  function onFormStart(event: Event) {
    const target = event.target as HTMLElement | null
    if (!target || target.id !== 'waitlist-email' || formStarted) return
    formStarted = true
    analytics.track('waitlist_form_start', { form: 'waitlist' })
  }

  void analytics.init()

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('click', onClick)
  document.addEventListener('focusin', onFormStart)
  document.addEventListener('input', onFormStart)
  onScroll()
})
