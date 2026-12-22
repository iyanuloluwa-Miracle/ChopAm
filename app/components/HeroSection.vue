<template>
  <section
    class="relative isolate overflow-x-clip bg-white"
    @mousemove="onParallax"
    @mouseleave="resetParallax"
  >
    <div class="relative mx-auto flex max-w-[1200px] flex-col justify-center px-4 pb-10 pt-2 sm:px-6 sm:pb-12 lg:min-h-[min(40rem,calc(100svh-5.5rem))] lg:pb-6 lg:pt-2">
      <div class="grid min-w-0 items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-8 xl:gap-12">
        <!-- Left copy -->
        <div class="relative z-10 mx-auto w-full min-w-0 max-w-xl text-center lg:mx-0 lg:text-left">
          <h1
            class="hero-rise font-display text-[clamp(1.9rem,6.2vw,3.75rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-ink sm:text-[clamp(2.25rem,5.2vw,3.75rem)] sm:leading-[1.02]"
          >
            <span class="block">Wetin I Go</span>
            <!-- Extra top margin clears the -8deg Chop rotation overlap into line 1 -->
            <span class="mt-6 flex flex-wrap items-center justify-center gap-x-1.5 sm:mt-6 sm:gap-x-2 md:mt-8 lg:mt-5 lg:flex-nowrap lg:justify-start">
              <span class="hero-chop-pill relative inline-flex shrink-0 -rotate-[8deg]">
                <span
                  class="relative inline-flex items-center justify-center rounded-full bg-gradient-to-br from-[#ffb21a] via-brand to-[#e07a00] px-3.5 py-1.5 text-[clamp(1.7rem,5.8vw,3.5rem)] leading-none text-white shadow-[0_10px_24px_rgba(255,166,0,0.45),inset_0_1px_0_rgba(255,255,255,0.35)] sm:px-7 sm:text-[clamp(2rem,5vw,3.5rem)] md:px-8"
                >
                  Chop
                </span>
                <span class="pointer-events-none absolute -top-2 -right-1 text-brand" aria-hidden="true">
                  <svg class="size-5 sm:size-7" viewBox="0 0 28 28" fill="none">
                    <path d="M8 20c4-2 8-8 10-14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
                    <path d="M16 18c3-1 6-4 8-8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
                    <path d="M6 12c2-3 3-6 3-9" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
                  </svg>
                </span>
                <span class="pointer-events-none absolute -bottom-1 -left-2 text-brand/80" aria-hidden="true">
                  <svg class="size-3.5 sm:size-[18px]" viewBox="0 0 18 18" fill="none">
                    <path d="M3 9c3 1 7 2 12 1" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                  </svg>
                </span>
              </span>
              <span>This Week?</span>
            </span>
          </h1>

          <p
            class="hero-rise-delay-1 mx-auto mt-5 max-w-[480px] text-[clamp(0.95rem,2.8vw,1.125rem)] leading-relaxed text-muted sm:mt-4 lg:mx-0"
          >
            Tell us your budget and how many people dey chop.
            We go help you plan your meals for the week and
            make your market list.
          </p>

          <div class="hero-rise-delay-2 mt-6 sm:mt-6">
            <a
              href="#join-waitlist"
              data-cta-location="hero"
              class="hero-cta group inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand to-[#f08c00] px-8 text-base font-bold text-white shadow-[0_12px_28px_rgba(255,166,0,0.38)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_16px_34px_rgba(255,166,0,0.48)] sm:h-[56px] sm:px-10 sm:text-lg"
            >
              Join the waitlist
              <span class="hero-cta-arrow inline-block transition-transform duration-300" aria-hidden="true">→</span>
            </a>
            <p class="hero-rise-delay-3 mt-3 text-sm font-medium text-muted/90" aria-live="polite">
              {{ heroSocialProof }}
            </p>
          </div>
        </div>

        <!-- Right visual — natural height on mobile; viewport-capped from lg up -->
        <div class="relative mx-auto w-full max-w-[480px] lg:mx-0 lg:flex lg:h-full lg:max-h-full lg:max-w-none lg:items-center">
          <div class="relative mx-auto h-[clamp(22rem,72svh,32rem)] w-full sm:h-[clamp(24rem,68svh,34rem)] lg:h-[min(36rem,calc(100svh-7rem))]">
            <!-- Orange stage -->
            <div
              class="absolute top-[16%] right-0 h-[76%] w-[86%] overflow-hidden rounded-[2.4rem] sm:rounded-[3.2rem] lg:rounded-[64px]"
              aria-hidden="true"
            >
              <div class="absolute inset-0 bg-gradient-to-br from-[#ffc14d] via-brand to-[#e07a00]" />
              <div class="absolute inset-0 bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.38),transparent_55%)]" />
              <div class="absolute inset-0 bg-[radial-gradient(circle_at_70%_75%,rgba(255,140,0,0.35),transparent_50%)]" />
              <span class="absolute top-6 left-6 text-3xl opacity-25 select-none">🍚</span>
              <span class="absolute right-8 bottom-10 text-3xl opacity-20 select-none">🌶️</span>
              <span class="absolute bottom-16 left-10 text-2xl opacity-15 select-none">🍌</span>
            </div>

            <!-- Soft glow behind person -->
            <div
              class="pointer-events-none absolute top-[20%] right-[8%] h-[58%] w-[70%] rounded-full bg-white/40 blur-3xl"
              aria-hidden="true"
            />

            <!-- Person cutout — placeholder while loading / on error -->
            <div class="hero-person-in absolute inset-0 z-[5]">
              <div
                v-show="imageStatus !== 'loaded'"
                class="hero-person-placeholder pointer-events-none absolute inset-x-[12%] bottom-0 top-[8%] rounded-[40%] bg-gradient-to-b from-white/35 via-[#ffe0a3]/50 to-[#e07a00]/25"
                :class="{ 'hero-person-shimmer': imageStatus === 'loading' && !reduceMotion }"
                aria-hidden="true"
              />

              <picture
                v-if="!preferLightJpg && imageStatus !== 'error'"
                :key="`full-${imageKey}`"
              >
                <source
                  type="image/webp"
                  :srcset="`${heroAssets.mobileWebp} 540w, ${heroAssets.desktopWebp} 864w`"
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 480px, 540px"
                >
                <source
                  type="image/jpeg"
                  :srcset="`${heroAssets.mobileJpg} 540w, ${heroAssets.desktopJpg} 864w`"
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 480px, 540px"
                >
                <img
                  ref="heroImg"
                  :src="heroAssets.desktopJpg"
                  alt="Cheerful Nigerian woman holding a plate of jollof rice, plantain and grilled chicken"
                  class="pointer-events-none mx-auto h-full w-full origin-bottom scale-[1.04] object-contain object-bottom drop-shadow-[0_30px_45px_rgba(120,60,0,0.3)] transition-opacity duration-500 ease-out sm:scale-[1.06] md:scale-[1.08]"
                  :class="[
                    imageStatus === 'loaded' ? 'opacity-100' : 'opacity-0',
                    reduceMotion ? 'duration-0' : '',
                  ]"
                  width="864"
                  height="1152"
                  fetchpriority="high"
                  decoding="async"
                  @load="onHeroLoad"
                  @error="onHeroError"
                >
              </picture>

              <img
                v-else-if="imageStatus !== 'error'"
                :key="`light-${imageKey}`"
                ref="heroImg"
                :src="heroAssets.desktopJpg"
                :srcset="`${heroAssets.mobileJpg} 540w, ${heroAssets.desktopJpg} 864w`"
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 480px, 540px"
                alt="Cheerful Nigerian woman holding a plate of jollof rice, plantain and grilled chicken"
                class="pointer-events-none mx-auto h-full w-full origin-bottom scale-[1.04] object-contain object-bottom drop-shadow-[0_30px_45px_rgba(120,60,0,0.3)] transition-opacity duration-500 ease-out sm:scale-[1.06] md:scale-[1.08]"
                :class="[
                  imageStatus === 'loaded' ? 'opacity-100' : 'opacity-0',
                  reduceMotion ? 'duration-0' : '',
                ]"
                width="864"
                height="1152"
                fetchpriority="high"
                decoding="async"
                @load="onHeroLoad"
                @error="onHeroError"
              >
            </div>

            <!-- Decorative floating elements -->
            <div class="pointer-events-none absolute inset-0 z-[6]" aria-hidden="true">
              <span
                class="hero-deco-in hero-deco-float absolute top-[8%] right-[10%] hidden text-3xl sm:block"
                :style="decoVars(1, 0.5)"
              >🌶️</span>
              <span
                class="hero-deco-in hero-twinkle absolute top-[4%] right-[32%] text-xl sm:text-2xl"
                style="animation-delay: 0.62s"
              >✨</span>
              <span
                class="hero-deco-in hero-deco-float-slow absolute top-[16%] right-[2%] hidden text-2xl md:block"
                :style="decoVars(-0.8, 0.72)"
              >🤩</span>
              <span
                class="hero-deco-in hero-deco-float absolute bottom-[16%] left-[2%] text-2xl sm:text-3xl"
                :style="decoVars(0.7, 0.8)"
              >🍌</span>
              <span
                class="hero-deco-in hero-twinkle absolute top-[36%] left-[4%] hidden text-lg sm:block"
                style="animation-delay: 0.9s"
              >🔥</span>
              <span
                class="hero-deco-in hero-deco-float-slow absolute top-[46%] right-[2%] hidden text-xl lg:block"
                :style="decoVars(-1, 1)"
              >😋</span>

              <svg
                class="absolute bottom-[26%] left-[14%] hidden h-16 w-16 text-brand/70 sm:block"
                viewBox="0 0 64 64"
                fill="none"
              >
                <path d="M8 40c10-2 22-14 28-28" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
                <path d="M34 18l6-2-2 6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M12 48c6 0 12-2 18-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 4" />
              </svg>
              <svg
                class="absolute top-[26%] right-[4%] hidden h-10 w-10 text-[#ff6b35]/80 md:block"
                viewBox="0 0 40 40"
                fill="currentColor"
              >
                <path d="M20 2l2.4 7.4H30l-6 4.4 2.3 7.2L20 16.6l-6.3 4.4 2.3-7.2-6-4.4h7.6L20 2z" />
              </svg>
            </div>

            <!-- Top-left: Today's Pick -->
            <div
              class="hero-card-in-a hero-float-a absolute top-[8%] left-0 z-20 flex w-[min(100%,11.25rem)] max-w-[calc(50%-0.35rem)] items-center gap-2 rounded-[16px] border border-black/5 bg-white/95 px-2.5 py-2 shadow-[0_12px_30px_rgba(40,20,0,0.12)] backdrop-blur-sm sm:top-[16%] sm:w-auto sm:max-w-[min(100%,15rem)] sm:gap-3.5 sm:rounded-[22px] sm:px-4 sm:py-3.5"
            >
              <span class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#fff1d6] text-base sm:size-12 sm:rounded-2xl sm:text-2xl">
                😋
              </span>
              <div class="min-w-0 text-left leading-tight">
                <p class="text-[11px] font-extrabold text-ink sm:text-[15px]">
                  Today's Pick
                </p>
                <p class="mt-0.5 text-[10px] font-medium leading-snug text-muted sm:text-sm">
                  Party Jollof & Dodo
                </p>
              </div>
            </div>

            <!-- Bottom-left: Weekly Budget -->
            <div
              class="hero-card-in-b hero-float-b absolute bottom-[2%] left-0 z-20 flex w-[min(100%,11.25rem)] max-w-[calc(50%-0.35rem)] items-center gap-2 rounded-[16px] border border-black/5 bg-white/95 px-2.5 py-2 shadow-[0_12px_30px_rgba(40,20,0,0.12)] backdrop-blur-sm sm:bottom-[4%] sm:w-auto sm:max-w-[min(100%,15.5rem)] sm:gap-3.5 sm:rounded-[22px] sm:px-4 sm:py-3.5"
            >
              <span class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#e8f8ef] text-base sm:size-12 sm:rounded-2xl sm:text-2xl">
                💰
              </span>
              <div class="min-w-0 text-left leading-tight">
                <p class="text-[11px] font-extrabold text-ink sm:text-[15px]">
                  Weekly Budget
                </p>
                <p class="mt-0.5 text-[10px] font-medium leading-snug text-muted sm:text-sm">
                  ₦20,000 · Example
                </p>
              </div>
            </div>

            <!-- Bottom-right: Market List -->
            <div
              class="hero-card-in-c hero-float-c absolute right-0 bottom-[16%] z-20 flex w-[min(100%,11.25rem)] max-w-[calc(50%-0.35rem)] items-center gap-2 rounded-[16px] border border-black/5 bg-white/95 px-2.5 py-2 shadow-[0_12px_30px_rgba(40,20,0,0.12)] backdrop-blur-sm sm:right-0 sm:bottom-[12%] sm:w-auto sm:max-w-[min(100%,15.5rem)] sm:gap-3.5 sm:rounded-[22px] sm:px-4 sm:py-3.5"
            >
              <span class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#ffe8d6] text-base sm:size-12 sm:rounded-2xl sm:text-2xl">
                🛒
              </span>
              <div class="min-w-0 text-left leading-tight">
                <p class="text-[11px] font-extrabold text-ink sm:text-[15px]">
                  Market List
                </p>
                <p class="mt-0.5 text-[10px] font-medium leading-snug text-muted sm:text-sm">
                  Rice, pepper & plantain
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const heroAssets = {
  desktopWebp: '/hero/chopam-hero-woman.webp',
  mobileWebp: '/hero/chopam-hero-woman-540.webp',
  desktopJpg: '/hero/chopam-hero-woman.jpg',
  mobileJpg: '/hero/chopam-hero-woman-540.jpg',
} as const

type ImageStatus = 'loading' | 'loaded' | 'error'

const { count, formatCount, fetchCount, hasFetched, countError } = useWaitlist()

const heroSocialProof = computed(() => {
  if (countError.value && count.value <= 0) {
    return 'Join the waitlist for early access.'
  }
  if (!hasFetched.value) {
    return 'Join the waitlist for early access.'
  }
  if (count.value <= 0) {
    return 'Be among the first to try ChopAm.'
  }
  if (count.value === 1) {
    return '🎉 1 person is waiting for ChopAm!'
  }
  return `🎉 Join ${formatCount(count.value)} others waiting for ChopAm!`
})

const parallax = ref({ x: 0, y: 0 })
const heroImg = ref<HTMLImageElement | null>(null)
const imageStatus = ref<ImageStatus>('loading')
const imageKey = ref(0)
const preferLightJpg = ref(false)
const reduceMotion = ref(false)
let hasRetried = false
let retryTimer: ReturnType<typeof setTimeout> | null = null

function markLoaded() {
  imageStatus.value = 'loaded'
}

function onHeroLoad() {
  markLoaded()
}

function onHeroError() {
  if (!hasRetried) {
    hasRetried = true
    imageStatus.value = 'loading'
    retryTimer = setTimeout(() => {
      imageKey.value += 1
    }, 1500)
    return
  }

  imageStatus.value = 'error'
}

function syncCachedImage() {
  const img = heroImg.value
  if (img && img.complete && img.naturalWidth > 0) {
    markLoaded()
  }
}

function detectConnectionHints() {
  if (import.meta.server) return

  reduceMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const connection = (navigator as Navigator & {
    connection?: { saveData?: boolean, effectiveType?: string }
  }).connection

  const effectiveType = connection?.effectiveType ?? ''
  preferLightJpg.value = Boolean(
    connection?.saveData
    || effectiveType === 'slow-2g'
    || effectiveType === '2g',
  )
}

watch(heroImg, (img) => {
  if (!img || imageStatus.value === 'loaded') return
  if (img.complete && img.naturalWidth > 0) {
    markLoaded()
    return
  }
  // Missed @load if the resource finished between render and listener attach
  img.decode?.().then(() => {
    if (img.naturalWidth > 0) markLoaded()
  }).catch(() => {})
}, { flush: 'post' })

function onParallax(event: MouseEvent) {
  if (import.meta.server) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (window.innerWidth < 1024) return

  const target = event.currentTarget as HTMLElement
  const rect = target.getBoundingClientRect()
  const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2
  const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2
  parallax.value = { x: nx * 6, y: ny * 4 }
}

function resetParallax() {
  parallax.value = { x: 0, y: 0 }
}

function decoVars(factor: number, delay: number) {
  return {
    '--px': `${parallax.value.x * factor}px`,
    '--py': `${parallax.value.y * factor * 0.8}px`,
    animationDelay: `${delay}s`,
  }
}

onBeforeMount(() => {
  detectConnectionHints()
})

onMounted(() => {
  void fetchCount()
  nextTick(() => {
    syncCachedImage()
    requestAnimationFrame(() => syncCachedImage())
  })
})

onBeforeUnmount(() => {
  if (retryTimer) clearTimeout(retryTimer)
})
</script>
