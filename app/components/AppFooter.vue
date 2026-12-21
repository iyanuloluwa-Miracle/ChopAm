<template>
  <footer class="border-t border-black/8 bg-white px-4 pt-10 pb-28 sm:px-6 sm:pt-12 sm:pb-24 lg:px-8">
    <div class="mx-auto flex max-w-[1200px] flex-col gap-8 md:flex-row md:items-start md:justify-between">
      <div class="max-w-sm">
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-1.5"
          aria-label="ChopAm home"
        >
          <img
            src="/chopam-logo.png"
            alt=""
            class="block size-8 object-contain"
            width="32"
            height="32"
          >
          <span class="mt-0.5 text-sm leading-none font-bold text-black">ChopAm</span>
        </NuxtLink>
        <p class="mt-3 text-sm leading-relaxed text-muted">
          Plan your meals, stay on budget, and make market without stress.
        </p>
      </div>

      <nav aria-label="Footer">
        <ul class="flex flex-wrap gap-x-5 gap-y-3">
          <li
            v-for="item in footerLinks"
            :key="item.to"
          >
            <NuxtLink
              :to="item.to"
              :data-cta-location="item.to.includes('join-waitlist') ? 'footer' : undefined"
              class="text-sm font-medium text-ink transition-colors hover:text-brand-deep"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>

    <div class="mx-auto mt-8 max-w-[1200px] border-t border-black/8 pt-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p class="text-sm text-muted">
          © {{ year }} ChopAm
        </p>
        <button
          type="button"
          class="self-start text-sm font-medium text-ink underline decoration-black/20 underline-offset-2 transition hover:text-brand-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          @click="openPreferences"
        >
          Cookie settings
        </button>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const footerLinks = [
  { to: '/#how-it-works', label: 'How it works' },
  { to: '/#features', label: 'Features' },
  { to: '/#join-waitlist', label: 'Waitlist' },
  { to: '/#faq', label: 'FAQ' },
  { to: '/#contact-us', label: 'Contact us' },
]

const year = new Date().getFullYear()
const { openPreferences } = useAnalytics()
</script>
