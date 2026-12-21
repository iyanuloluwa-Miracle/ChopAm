<template>
  <section
    id="features"
    class="scroll-mt-28 bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
  >
    <div class="mx-auto max-w-[1200px]">
      <div class="mx-auto max-w-xl text-center sm:max-w-2xl">
        <h2 class="font-display flex justify-center text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold tracking-[-0.02em]">
          <span class="inline-block -rotate-[8deg] rounded-full bg-brand px-5 py-1.5 text-white shadow-[0_8px_20px_rgba(255,166,0,0.35)] sm:px-7">
            Features
          </span>
        </h2>
        <p class="mx-auto mt-5 max-w-[34rem] text-[clamp(0.95rem,2vw,1.125rem)] leading-relaxed text-balance text-muted">
          Everything you need to plan meals, stay on budget, and make market without stress.
        </p>
      </div>

      <div class="mt-10 grid grid-cols-1 items-stretch gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        <article
          v-for="feature in features"
          :key="feature.title"
          class="flex h-full min-w-0 flex-col items-center rounded-[20px] border border-brand/10 bg-white px-4 py-[22px] text-center shadow-[0_2px_4px_rgba(0,0,0,0.08)] transition-shadow duration-300 hover:shadow-[0_10px_28px_rgba(255,166,0,0.18)] sm:px-5"
        >
          <!-- Icon row: equal box, centred -->
          <div class="flex size-[100px] shrink-0 items-center justify-center">
            <img
              :src="feature.icon"
              :alt="feature.alt"
              class="max-h-full max-w-full object-contain"
              width="100"
              height="100"
              loading="lazy"
            >
          </div>

          <!-- Heading row: reserved 2-line height so all titles align -->
          <h3 class="mt-5 flex min-h-[2.75em] w-full items-start justify-center text-[1.25rem] font-semibold leading-[1.25] text-ink sm:text-[1.375rem] lg:text-[1.5rem]">
            {{ feature.title }}
          </h3>

          <!-- Description row: grows so CTAs share a baseline -->
          <p class="mt-4 w-full flex-1 text-[0.95rem] leading-snug text-[#666] sm:text-[1.05rem] lg:text-[1.125rem]">
            {{ feature.description }}
          </p>

          <!-- CTA row: pinned to card bottom -->
          <NuxtLink
            :to="feature.href"
            :data-cta-location="feature.href.includes('join-waitlist') ? 'features' : undefined"
            class="mt-auto pt-[18px] text-[1rem] font-bold leading-none text-brand transition-colors duration-200 hover:text-brand-deep sm:text-[1.125rem]"
          >
            Learn More
          </NuxtLink>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const features = [
  {
    icon: '/features/quality.png',
    alt: 'Award badge for trusted meal quality',
    title: 'Naija Favourites',
    description: 'Plan around dishes you already love — jollof, swallow, ofada and everyday home food.',
    href: '/#how-it-works',
  },
  {
    icon: '/features/fast.png',
    alt: 'Rocket icon for fast meal planning',
    title: 'Fast Weekly Plans',
    description: 'Tell us your budget and how many people dey chop — we go set your week in minutes.',
    href: '/#join-waitlist',
  },
  {
    icon: '/features/budget.png',
    alt: 'Hands exchanging money for budget control',
    title: 'Budget Control',
    description: 'Stay within your weekly spend while still eating well. No surprise market bills.',
    href: '/#how-it-works',
  },
  {
    icon: '/features/mobile.png',
    alt: 'Phone with meal selection confirmed',
    title: 'Ready Market List',
    description: 'Get a clear shopping list so you know exactly wetin to buy before you enter market.',
    href: '/#join-waitlist',
  },
]
</script>
