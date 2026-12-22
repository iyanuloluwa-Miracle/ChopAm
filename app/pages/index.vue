<script setup lang="ts">
usePageSeo({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  socialTitle: SOCIAL_TITLE,
  socialDescription: SOCIAL_DESCRIPTION,
})

const { fetchCount, startPolling } = useWaitlist()
await fetchCount()

onMounted(() => {
  startPolling()
})
</script>

<template>
  <div>
    <HeroSection />

    <HowItWorks />

    <FeaturesSection />

    <WaitlistSection />

    <FaqSection />

    <ContactSection />
  </div>
</template>
