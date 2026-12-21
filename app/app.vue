<script setup lang="ts">
useHead({
  titleTemplate: (titleChunk) => formatPageTitle(titleChunk),
})

usePageSeo()
</script>

<template>
  <div class="min-h-screen bg-white font-sans text-brand antialiased">
    <AppNavbar />
    <main class="pt-[5.5rem] sm:pt-24">
      <NuxtPage />
    </main>
    <AppFooter />
    <WaitlistChatWidget />
    <CookieConsent />
  </div>
</template>
