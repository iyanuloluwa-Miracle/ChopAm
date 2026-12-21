<template>
  <div
    v-if="showBanner"
    class="pointer-events-none fixed inset-x-0 bottom-0 z-[70] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-4"
  >
    <div
      class="pointer-events-auto mx-auto flex w-full max-w-[720px] flex-col gap-3 rounded-3xl border border-black/8 bg-white p-4 shadow-[0_16px_40px_rgba(40,20,0,0.16)] sm:flex-row sm:items-end sm:gap-4 sm:p-5"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-copy"
    >
      <div class="min-w-0 flex-1">
        <h2
          id="cookie-consent-title"
          class="text-base font-extrabold text-ink"
        >
          Cookies for launch insights
        </h2>
        <p
          id="cookie-consent-copy"
          class="mt-1.5 text-sm leading-relaxed text-muted"
        >
          ChopAm uses optional analytics cookies to understand visits and waitlist conversions. We never send your email address or other personal details to analytics tools.
        </p>
      </div>

      <div class="flex shrink-0 flex-col gap-2 sm:flex-row">
        <button
          type="button"
          class="inline-flex h-11 items-center justify-center rounded-full border border-black/10 bg-white px-4 text-sm font-bold text-ink transition hover:bg-[#FFF1D6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          @click="setConsent('denied')"
        >
          Essential only
        </button>
        <button
          type="button"
          class="inline-flex h-11 items-center justify-center rounded-full bg-brand px-4 text-sm font-bold text-white shadow-[0_8px_18px_rgba(255,166,0,0.28)] transition hover:bg-brand-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
          @click="setConsent('granted')"
        >
          Allow analytics
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { bannerOpen, setConsent } = useAnalytics()
const hydrated = ref(false)
const showBanner = computed(() => hydrated.value && bannerOpen.value)

onMounted(() => {
  hydrated.value = true
})
</script>
