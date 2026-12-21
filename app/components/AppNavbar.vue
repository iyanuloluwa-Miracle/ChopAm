<template>
  <header class="pointer-events-none fixed inset-x-0 top-0 z-50 pt-[max(0.75rem,env(safe-area-inset-top))] sm:pt-5">
    <div class="pointer-events-none mx-auto max-w-[1200px] px-4 sm:px-6">
      <nav
        class="pointer-events-auto relative w-full rounded-full border border-black/5 bg-white px-2 py-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
        aria-label="Primary"
      >
        <div class="flex items-center justify-between gap-2">
          <NuxtLink
            to="/"
            class="relative z-10 flex min-w-0 shrink-0 items-center gap-1.5 rounded-full py-1 pl-1 pr-2"
            aria-label="ChopAm home"
            @click="closeMenu"
          >
            <img
              src="/chopam-logo.png"
              alt=""
              class="block size-8 shrink-0 object-contain"
            >
            <span class="mt-0.5 truncate text-sm leading-none font-bold text-black">ChopAm</span>
          </NuxtLink>

          <div class="absolute inset-y-0 left-1/2 hidden -translate-x-1/2 items-center gap-0.5 md:flex">
            <NuxtLink
              v-for="item in navLinks"
              :key="item.to"
              :to="item.to"
              class="whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-medium text-black transition-colors hover:bg-brand/10 hover:text-black lg:px-3.5"
            >
              {{ item.label }}
            </NuxtLink>
          </div>

          <div class="relative z-10 flex shrink-0 items-center gap-1">
            <NuxtLink
              to="/#join-waitlist"
              data-cta-location="navbar"
              class="inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-brand px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-deep hover:text-white sm:px-3.5"
              @click="closeMenu"
            >
              <span class="sm:hidden">Join</span>
              <span class="hidden sm:inline">Join waitlist</span>
            </NuxtLink>

            <button
              type="button"
              class="inline-flex size-11 items-center justify-center rounded-full text-black transition-colors hover:bg-brand/10 md:hidden"
              :aria-expanded="menuOpen"
              aria-controls="mobile-nav"
              :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
              @click="menuOpen = !menuOpen"
            >
              <svg
                v-if="!menuOpen"
                class="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
              <svg
                v-else
                class="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <div
        id="mobile-nav"
        class="pointer-events-auto mt-2 overflow-hidden transition-[max-height,opacity] duration-300 ease-out md:hidden"
        :class="menuOpen ? 'max-h-[min(24rem,calc(100dvh-6rem))] opacity-100' : 'pointer-events-none max-h-0 opacity-0'"
        :aria-hidden="!menuOpen"
      >
        <div class="rounded-3xl border border-black/5 bg-white p-2 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
          <NuxtLink
            v-for="item in navLinks"
            :key="item.to"
            :to="item.to"
            class="block rounded-2xl px-4 py-3 text-sm font-medium text-black transition-colors hover:bg-brand/10"
            @click="closeMenu"
          >
            {{ item.label }}
          </NuxtLink>
          <NuxtLink
            to="/#join-waitlist"
            data-cta-location="navbar_mobile"
            class="mt-1 block rounded-2xl bg-brand px-4 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-brand-deep"
            @click="closeMenu"
          >
            Join waitlist
          </NuxtLink>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const navLinks = [
  { to: '/#how-it-works', label: 'How it works' },
  { to: '/#features', label: 'Features' },
  { to: '/#faq', label: 'FAQ' },
  { to: '/#contact-us', label: 'Contact us' },
]

const menuOpen = ref(false)

function closeMenu() {
  menuOpen.value = false
}

function onResize() {
  if (window.matchMedia('(min-width: 768px)').matches) {
    closeMenu()
  }
}

onMounted(() => {
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize)
})
</script>
