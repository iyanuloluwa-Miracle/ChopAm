<template>
  <section class="relative isolate overflow-x-hidden bg-white">
    <div
      class="relative mx-auto flex max-w-5xl items-center justify-center px-4 py-10 sm:py-16 md:min-h-[calc(100vh-5rem)] md:py-24"
    >
      <!-- Desktop / tablet: up to 6 edge emojis -->
      <div class="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
        <span
          v-for="item in desktopEmojis"
          :key="`${item.emoji}-${item.top}-${item.left ?? item.right}`"
          class="hero-emoji absolute select-none"
          :class="item.float"
          :style="emojiStyle(item)"
        >
          {{ item.emoji }}
        </span>
      </div>

      <!-- Mobile: 3–4 edge emojis -->
      <div class="pointer-events-none absolute inset-0 md:hidden" aria-hidden="true">
        <span
          v-for="item in mobileEmojis"
          :key="`m-${item.emoji}-${item.top}`"
          class="hero-emoji absolute select-none"
          :class="item.float"
          :style="emojiStyle(item)"
        >
          {{ item.emoji }}
        </span>
      </div>

      <div class="hero-copy relative z-10 mx-auto max-w-3xl px-2 text-center sm:px-6">
        <h1
          class="text-[34px] leading-[1.08] font-bold tracking-tight text-black sm:text-[44px] md:text-[52px] xl:text-[64px]"
        >
          <span class="block">Wetin I Go</span>
          <span class="block text-brand">Chop?</span>
        </h1>

        <p class="mx-auto mt-5 max-w-md text-sm leading-relaxed text-black/65 sm:mt-6 sm:text-base md:text-lg">
          Tell ChopAm what you dey feel, and we go point you to the right plate.
        </p>

        <div class="mt-6 flex justify-center sm:mt-8">
          <a
            href="#join-waitlist"
            class="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#e69500]"
          >
            Join waitlist
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
type HeroEmoji = {
  emoji: string
  size: string
  rotate: number
  float: 'hero-float-a' | 'hero-float-b' | 'hero-float-c'
  top?: string
  left?: string
  right?: string
  bottom?: string
}

const desktopEmojis: HeroEmoji[] = [
  { emoji: '🍚', size: '2.75rem', rotate: -12, top: '12%', left: '4%', float: 'hero-float-a' },
  { emoji: '🌶️', size: '2.1rem', rotate: 16, top: '18%', right: '6%', float: 'hero-float-b' },
  { emoji: '🤔', size: '2.4rem', rotate: -8, top: '48%', left: '3%', float: 'hero-float-c' },
  { emoji: '⏱️', size: '2.2rem', rotate: 10, top: '46%', right: '4%', float: 'hero-float-a' },
  { emoji: '🛒', size: '2.5rem', rotate: -14, bottom: '14%', left: '10%', float: 'hero-float-b' },
  { emoji: '✨', size: '2rem', rotate: 8, bottom: '16%', right: '11%', float: 'hero-float-c' },
]

const mobileEmojis: HeroEmoji[] = [
  { emoji: '🍚', size: '1.85rem', rotate: -10, top: '4%', left: '4%', float: 'hero-float-a' },
  { emoji: '🌶️', size: '1.6rem', rotate: 12, top: '6%', right: '5%', float: 'hero-float-b' },
  { emoji: '🤔', size: '1.7rem', rotate: -8, bottom: '8%', left: '6%', float: 'hero-float-c' },
  { emoji: '✨', size: '1.55rem', rotate: 10, bottom: '10%', right: '7%', float: 'hero-float-a' },
]

function emojiStyle(item: HeroEmoji) {
  return {
    top: item.top,
    left: item.left,
    right: item.right,
    bottom: item.bottom,
    fontSize: item.size,
    transform: `rotate(${item.rotate}deg)`,
  }
}
</script>
