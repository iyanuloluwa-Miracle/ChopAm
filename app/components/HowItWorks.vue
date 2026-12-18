<template>
  <section
    id="how-it-works"
    ref="sectionRef"
    class="scroll-mt-28 overflow-x-clip bg-[#FFF9F0] px-5 py-14 sm:px-6 sm:py-16 lg:py-20"
  >
    <div class="mx-auto max-w-[1200px]">
      <!-- Header -->
      <div
        class="mx-auto max-w-2xl text-center transition duration-700 ease-out"
        :class="visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'"
      >
        <h2 class="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold tracking-[-0.02em] text-ink">
          How It
          <span class="relative inline-block">
            Works
            <svg
              class="pointer-events-none absolute -bottom-1 left-0 w-full text-brand"
              viewBox="0 0 120 10"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 7c18-4 36-5 56-3 18 2 36 3 54-1"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
              />
            </svg>
          </span>
        </h2>
        <p class="mx-auto mt-5 max-w-[36rem] text-[clamp(0.95rem,2vw,1.125rem)] leading-relaxed text-balance text-muted">
          From “Wetin I go chop?” to a full week of meals in three simple steps.
        </p>
      </div>

      <!-- Steps -->
      <ol class="relative mt-12 grid grid-cols-1 gap-10 sm:mt-14 md:grid-cols-3 md:gap-6 lg:gap-8">
        <li
          v-for="(step, index) in steps"
          :key="step.number"
          class="relative flex flex-col items-center text-center transition duration-700 ease-out md:min-h-0"
          :class="visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'"
          :style="{ transitionDelay: visible ? `${index * 120 + 80}ms` : '0ms' }"
        >
          <!-- Illustration + badge -->
          <div class="relative mb-5">
            <div
              class="flex size-[7.5rem] items-center justify-center rounded-full bg-[#FFE8C2] sm:size-[8.5rem] lg:size-[9.5rem]"
            >
              <img
                :src="step.icon"
                :alt="step.alt"
                class="size-[70%] object-contain transition-transform duration-300 ease-out hover:-translate-y-1"
                width="120"
                height="120"
                loading="lazy"
              >
            </div>
            <span
              class="absolute -top-1 -right-1 flex size-9 items-center justify-center rounded-full bg-brand text-sm font-extrabold text-white shadow-[0_6px_16px_rgba(255,166,0,0.4)] sm:size-10 sm:text-base"
            >
              {{ step.number }}
            </span>

            <!-- Sparkle accents -->
            <span
              class="pointer-events-none absolute top-2 left-1 text-brand/70"
              aria-hidden="true"
            >✦</span>
          </div>

          <h3 class="min-h-0 w-full text-[1.2rem] font-bold leading-snug text-ink md:min-h-[2.6em] md:text-[1.3rem] lg:text-[1.4rem]">
            {{ step.title }}
          </h3>
          <p class="mt-3 max-w-[18rem] text-[0.95rem] leading-relaxed text-[#666] md:text-[1rem]">
            {{ step.description }}
          </p>

          <!-- Desktop curved dotted arrow to next step -->
          <svg
            v-if="index < steps.length - 1"
            class="pointer-events-none absolute top-[3.25rem] -right-6 z-10 hidden h-12 w-12 text-brand md:block lg:-right-8 lg:h-14 lg:w-16"
            :class="index === 0 ? '-mt-2' : 'mt-3'"
            viewBox="0 0 80 48"
            fill="none"
            aria-hidden="true"
          >
            <path
              v-if="index === 0"
              d="M4 36c16-22 40-28 68-20"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-dasharray="3 7"
              class="hiw-arrow-path"
            />
            <path
              v-else
              d="M4 12c18 20 42 28 68 18"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-dasharray="3 7"
              class="hiw-arrow-path"
            />
            <path
              v-if="index === 0"
              d="M64 10l10 6-8 8"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              v-else
              d="M64 36l10-4-4-10"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>

          <!-- Mobile downward dotted arrow -->
          <svg
            v-if="index < steps.length - 1"
            class="mt-6 h-10 w-8 text-brand md:hidden"
            viewBox="0 0 32 48"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M16 2c-6 12 6 20 0 34"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-dasharray="3 6"
            />
            <path
              d="M10 34l6 10 6-10"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </li>
      </ol>

      <!-- CTA -->
      <div
        class="mt-12 flex flex-col items-center text-center transition duration-700 ease-out sm:mt-14"
        :class="visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'"
        :style="{ transitionDelay: visible ? '420ms' : '0ms' }"
      >
        <a
          href="#join-waitlist"
          class="hero-cta group inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand to-[#f08c00] px-8 text-base font-bold text-white shadow-[0_12px_28px_rgba(255,166,0,0.38)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_16px_34px_rgba(255,166,0,0.48)] sm:h-[56px] sm:px-10 sm:text-lg"
        >
          Join the waitlist
          <span class="hero-cta-arrow inline-block transition-transform duration-300" aria-hidden="true">→</span>
        </a>
        <p class="mt-3 text-sm font-medium text-muted/90">
          Be among the first to try ChopAm.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  {
    number: '01',
    title: 'Set Your Budget',
    description: 'Tell us how much you wan spend and how many people dey chop.',
    icon: '/how-it-works/budget.svg',
    alt: 'Wallet with Nigerian naira notes and coins',
  },
  {
    number: '02',
    title: 'Get Your Meal Plan',
    description: 'We create a weekly meal plan filled with your favourite Naija dishes, based on your budget.',
    icon: '/how-it-works/mealplan.svg',
    alt: 'Meal planning calendar with a plate of Nigerian jollof rice',
  },
  {
    number: '03',
    title: 'Hit the Market',
    description: 'Get a ready-made shopping list so you know exactly wetin to buy.',
    icon: '/how-it-works/market.svg',
    alt: 'Shopping basket with fresh tomatoes, peppers and groceries',
  },
]

const sectionRef = ref<HTMLElement | null>(null)
const visible = ref(false)
let observer: IntersectionObserver | null = null

onMounted(() => {
  const el = sectionRef.value
  if (!el) return

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    visible.value = true
    return
  }

  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry?.isIntersecting) {
        visible.value = true
        observer?.disconnect()
      }
    },
    { threshold: 0.2 },
  )

  observer.observe(el)
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>
