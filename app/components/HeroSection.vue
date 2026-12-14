<template>
  <section class="relative isolate overflow-hidden bg-white">
    <!-- Soft brand atmosphere (from Figma glow treatment) -->
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <div class="absolute -left-40 -top-24 size-[28rem] rounded-full bg-brand/15 blur-3xl" />
      <div class="absolute -right-20 top-10 size-[32rem] rounded-full bg-brand/20 blur-3xl" />
    </div>

    <div class="relative mx-auto max-w-6xl px-6 pb-16 pt-4 sm:pb-20 lg:pb-24">
      <div class="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-8 xl:gap-12">
        <!-- Left copy -->
        <div class="relative z-10 max-w-xl">
          <h1 class="text-[40px] leading-[1.05] font-bold tracking-tight text-[#2d2d2d] sm:text-[48px] md:text-[56px] xl:text-[61px]">
            <span class="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>Wetin</span>
              <span class="inline-flex -rotate-[11deg]">
                <span
                  class="inline-flex items-center justify-center rounded-[54px] bg-gradient-to-br from-brand to-[#d58000] px-5 py-1.5 text-[36px] leading-none text-white sm:px-7 sm:text-[44px] md:px-9 md:text-[52px] xl:text-[58px]"
                >
                  Chop
                </span>
              </span>
            </span>
            <span class="mt-1 block sm:mt-0">for Your Mood</span>
          </h1>

          <p class="mt-5 max-w-lg text-base leading-relaxed text-[#666] sm:mt-6 sm:text-lg md:text-[22px] md:leading-snug">
            Tell ChopAm what you dey feel, and we go point you to the right plate — from jollof to street snacks.
          </p>

          <div class="mt-7 sm:mt-9">
            <a
              href="#join-waitlist"
              class="inline-flex items-center justify-center rounded-full bg-brand px-8 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#e69500] sm:px-10 sm:py-4 sm:text-lg"
            >
              Join waitlist
            </a>
          </div>
        </div>

        <!-- Right visual -->
        <div class="relative mx-auto w-full max-w-[560px] lg:mx-0 lg:max-w-none">
          <div class="relative mx-auto aspect-[1.05/1] w-full max-w-[520px] sm:max-w-[560px]">
            <!-- Orange stage -->
            <div
              class="absolute top-[17%] right-0 h-[80%] w-[82%] overflow-hidden rounded-[2.5rem] bg-brand sm:rounded-[3.5rem] lg:rounded-[67px]"
              aria-hidden="true"
            />

            <!-- Person image (mirrored to match Figma orientation) -->
            <div class="absolute top-0 right-0 h-[95%] w-[88%]">
              <img
                src="/hero/hero-person.png"
                alt="Person holding a pizza slice"
                class="pointer-events-none h-full w-full scale-x-[-1] object-contain object-right-top"
                width="587"
                height="585"
              >
            </div>

            <!-- Delivery badge -->
            <div
              class="hero-float-a absolute top-[22%] left-0 z-10 flex items-center gap-3 rounded-[14px] bg-white px-4 py-2.5 shadow-[0_2px_4px_rgba(0,0,0,0.08)] sm:gap-4 sm:px-5 sm:py-3"
            >
              <img
                src="/hero/icon-rocket.png"
                alt=""
                class="size-9 object-contain mix-blend-screen sm:size-11"
                width="49"
                height="49"
              >
              <div class="leading-tight">
                <p class="text-sm font-bold text-[#404040] sm:text-lg">
                  Smart pick
                </p>
                <p class="text-sm font-medium text-[#666] sm:text-base">
                  in minutes
                </p>
              </div>
            </div>

            <!-- Social proof badge -->
            <div
              class="hero-float-b absolute bottom-[6%] left-0 z-10 flex items-center gap-3 rounded-[14px] bg-white px-3.5 py-2.5 shadow-[0_2px_4px_rgba(0,0,0,0.08)] sm:gap-4 sm:px-5 sm:py-3"
            >
              <img
                src="/hero/avatar-chef.png"
                alt=""
                class="size-11 rounded-full border border-[#2d2d2d] object-cover sm:size-14"
                width="58"
                height="58"
              >
              <div>
                <p class="text-base font-bold text-[#404040] sm:text-xl">
                  Chef Ada
                </p>
                <div class="mt-0.5 flex items-center gap-3 sm:gap-4">
                  <span class="inline-flex items-center gap-1.5 text-sm font-medium text-[#666] sm:text-base">
                    <img src="/hero/icon-star.png" alt="" class="size-4 mix-blend-screen sm:size-5" width="21" height="21">
                    4.9
                  </span>
                  <span class="inline-flex items-center gap-1.5 text-sm font-medium text-[#666] sm:text-base">
                    <img src="/hero/icon-heart.svg" alt="" class="size-3.5 sm:size-4" width="16" height="16">
                    2k likes
                  </span>
                </div>
              </div>
            </div>

            <!-- Location badge -->
            <div
              class="hero-float-c absolute right-0 bottom-[12%] z-10 flex items-center gap-3 rounded-[14px] bg-white px-4 py-2.5 shadow-[0_2px_4px_rgba(0,0,0,0.08)] sm:gap-4 sm:px-5 sm:py-3"
            >
              <img
                src="/hero/icon-location.png"
                alt=""
                class="size-9 object-contain mix-blend-screen sm:size-11"
                width="49"
                height="49"
              >
              <div class="leading-tight">
                <p class="text-sm font-bold text-[#404040] sm:text-lg">
                  Near you
                </p>
                <p class="text-sm font-medium text-[#666] sm:text-base">
                  wherever you dey
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
