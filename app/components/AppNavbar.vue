<template>
  <header class="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center pt-5">
    <nav
      class="pointer-events-auto mx-4 flex max-w-[calc(100%-2rem)] items-center gap-1 rounded-full border border-brand/15 bg-white/90 px-2 py-1.5 shadow-[0_8px_30px_rgb(255_166_0_/_0.18)] backdrop-blur-md"
      aria-label="Primary"
    >
      <NuxtLink
        to="/"
        class="flex shrink-0 items-center gap-1.5 rounded-full py-1 pl-1 pr-2.5"
        aria-label="ChopAm home"
      >
        <img
          src="/chopam-logo.png"
          alt=""
          class="block size-8 object-contain"
        >
        <span class="mt-0.5 text-sm leading-none font-bold text-black">ChopAm</span>
      </NuxtLink>

      <div class="flex items-center gap-0.5 pr-1">
        <NuxtLink
          v-for="item in links"
          :key="item.to"
          :to="item.to"
          class="whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors"
          :class="item.cta
            ? 'bg-brand text-white shadow-none hover:bg-[#e69500] hover:text-white'
            : 'text-black hover:bg-brand/10 hover:text-black'"
        >
          {{ item.label }}
        </NuxtLink>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
const links = [
  { to: '/#how-it-works', label: 'How it works' },
  { to: '/#features', label: 'Features' },
  { to: '/#faq', label: 'FAQ' },
  { to: '/#contact', label: 'Contact us' },
  { to: '/#join-waitlist', label: 'Join waitlist', cta: true },
]
</script>
