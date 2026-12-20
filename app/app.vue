<script setup lang="ts">
const DEFAULT_TITLE = 'ChopAm | Nigerian Meal Planner & Budget-Friendly Recipes'
const SITE_NAME = 'ChopAm'

useHead({
  titleTemplate: (titleChunk) => {
    if (!titleChunk || titleChunk === SITE_NAME) {
      return DEFAULT_TITLE
    }

    // Preserve the homepage SEO title and any page title that already includes the brand.
    if (
      titleChunk === DEFAULT_TITLE
      || titleChunk.startsWith(`${SITE_NAME} |`)
      || titleChunk.endsWith(` | ${SITE_NAME}`)
    ) {
      return titleChunk
    }

    return `${titleChunk} | ${SITE_NAME}`
  },
})
</script>

<template>
  <div class="min-h-screen bg-white font-sans text-brand antialiased">
    <AppNavbar />
    <main class="pt-[5.5rem] sm:pt-24">
      <NuxtPage />
    </main>
    <AppFooter />
    <WaitlistChatWidget />
  </div>
</template>
