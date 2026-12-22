<template>
  <div
    class="pointer-events-none fixed z-[60] flex max-w-[calc(100vw-1.25rem)] flex-col items-end gap-2"
    :style="{
      right: 'max(0.75rem, env(safe-area-inset-right))',
      bottom: 'max(0.75rem, env(safe-area-inset-bottom))',
    }"
  >
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="translate-y-3 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="translate-y-2 opacity-0"
    >
      <div
        v-if="visible && !minimized && !waitlistInView && !hideForConsent"
        class="pointer-events-auto w-[min(calc(100vw-1.5rem),20rem)] rounded-2xl border border-black/5 bg-white p-3.5 text-left shadow-[0_14px_40px_rgba(40,20,0,0.14)]"
      >
        <div class="flex items-start gap-3">
          <button
            type="button"
            class="flex min-w-0 flex-1 items-start gap-3 text-left"
            data-cta-location="widget"
            @click="scrollToWaitlist"
          >
            <span class="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-[#FFF1D6] text-xl">
              <img src="/chopam-logo.png" alt="" class="size-7 object-contain" width="28" height="28">
              <span
                v-if="hasFetched"
                class="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-[#25D366] ring-2 ring-white"
                :class="{ 'animate-pulse': hasFetched }"
                aria-hidden="true"
              />
            </span>

            <span class="min-w-0 flex-1">
              <span class="block text-sm font-bold break-words text-ink">
                🍲 {{ bubbleCountLine }}
              </span>
              <span class="mt-0.5 block text-xs font-medium text-muted">
                Make you no carry last 😋
              </span>
            </span>
          </button>

          <button
            type="button"
            class="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted transition hover:bg-black/5 hover:text-ink"
            aria-label="Close waitlist notification"
            @click="dismiss"
          >
            <svg class="size-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M4 4l8 8M12 4L4 12" stroke-linecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </Transition>

    <button
      v-if="visible && minimized && !waitlistInView && !hideForConsent"
      type="button"
      class="pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-full border border-black/5 bg-white px-3.5 py-2.5 text-sm font-bold text-ink shadow-[0_10px_28px_rgba(40,20,0,0.12)]"
      aria-label="Open waitlist notification"
      data-cta-location="widget_minimized"
      @click="minimized = false"
    >
      <span class="text-base">🍲</span>
      Join waitlist
    </button>
  </div>
</template>

<script setup lang="ts">
const { count, formatCount, fetchCount, hasFetched, countError, startPolling } = useWaitlist()

const { bannerOpen } = useAnalytics()
const visible = ref(false)
const minimized = ref(false)
const waitlistInView = ref(false)
const hideForConsent = computed(() => bannerOpen.value)
const dismissed = useState('waitlist-chat-dismissed', () => false)
let waitlistObserver: IntersectionObserver | null = null

function updateWaitlistInView() {
  if (!import.meta.client) return
  const waitlist = document.getElementById('join-waitlist')
  if (!waitlist) {
    waitlistInView.value = false
    return
  }

  const rect = waitlist.getBoundingClientRect()
  waitlistInView.value = rect.top < window.innerHeight - 24 && rect.bottom > 96
}

const bubbleCountLine = computed(() => {
  if (countError.value && count.value === 0) {
    return 'Join the waitlist!'
  }
  if (!hasFetched.value) {
    return 'Join the waitlist!'
  }
  if (count.value === 0) {
    return 'Be first to join!'
  }
  if (count.value === 1) {
    return '1 person don join!'
  }
  return `${formatCount(count.value)} people don join!`
})

function dismiss() {
  dismissed.value = true
  minimized.value = true
}

function scrollToWaitlist() {
  const el = document.getElementById('join-waitlist')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.replaceState(null, '', '#join-waitlist')
  }
  const input = document.getElementById('waitlist-email') as HTMLInputElement | null
  setTimeout(() => input?.focus(), 400)
}

onMounted(async () => {
  if (dismissed.value) {
    minimized.value = true
  }

  updateWaitlistInView()
  window.addEventListener('scroll', updateWaitlistInView, { passive: true })
  window.addEventListener('resize', updateWaitlistInView)

  const waitlist = document.getElementById('join-waitlist')
  if (waitlist && 'IntersectionObserver' in window) {
    waitlistObserver = new IntersectionObserver(
      () => {
        updateWaitlistInView()
      },
      { threshold: [0, 0.1, 0.25, 0.5] },
    )
    waitlistObserver.observe(waitlist)
  }

  await fetchCount()
  startPolling()

  window.setTimeout(() => {
    visible.value = true
    updateWaitlistInView()
  }, 2800)
})

onBeforeUnmount(() => {
  waitlistObserver?.disconnect()
  waitlistObserver = null
  if (import.meta.client) {
    window.removeEventListener('scroll', updateWaitlistInView)
    window.removeEventListener('resize', updateWaitlistInView)
  }
})</script>
