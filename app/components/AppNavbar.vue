<template>
  <header class="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center pt-5">
    <nav
      class="pointer-events-auto mx-4 flex max-w-[calc(100%-2rem)] items-center gap-1 rounded-full border border-slate-200/80 bg-white/90 px-2 py-1.5 shadow-[0_8px_30px_rgb(15_23_42_/_0.08)] backdrop-blur-md"
      aria-label="Primary"
    >
      <NuxtLink
        to="/"
        class="flex size-10 shrink-0 items-center justify-center rounded-full"
        aria-label="ChopAm home"
      >
        <img
          src="/chopam-logo.png"
          alt=""
          class="size-8 object-contain mix-blend-multiply"
        >
      </NuxtLink>

      <div class="flex items-center gap-0.5 pr-1">
        <NuxtLink
          v-for="item in links"
          :key="item.to"
          :to="item.to"
          class="whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          :class="item.cta
            ? 'bg-slate-900 text-white hover:bg-slate-800 hover:text-white'
            : ''"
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
  { to: '/#join-waitlist', label: 'Join waitlist', cta: true },
]
</script>
