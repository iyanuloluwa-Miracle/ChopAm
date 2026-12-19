<template>
  <section
    id="faq"
    ref="sectionRef"
    class="scroll-mt-28 bg-white px-4 py-12 pb-28 sm:px-6 sm:py-16 sm:pb-20 lg:px-8 lg:py-20"
  >
    <div class="relative mx-auto max-w-[1200px]">
      <!-- Soft food decorations -->
      <span
        class="faq-float pointer-events-none absolute top-0 left-0 text-xl opacity-40 sm:top-4 sm:left-4 sm:text-3xl sm:opacity-50"
        aria-hidden="true"
      >🍲</span>
      <span
        class="faq-float-delay pointer-events-none absolute top-1 right-0 text-lg opacity-35 sm:top-10 sm:right-8 sm:text-2xl sm:opacity-45"
        aria-hidden="true"
      >🍌</span>
      <span
        class="faq-float pointer-events-none absolute bottom-8 left-6 hidden text-2xl opacity-40 sm:block"
        aria-hidden="true"
      >🍅</span>
      <span
        class="faq-float-delay pointer-events-none absolute right-10 bottom-16 text-xl opacity-40 sm:text-2xl"
        aria-hidden="true"
      >🌶️</span>
      <span
        class="pointer-events-none absolute top-[28%] right-[8%] text-brand/50"
        aria-hidden="true"
      >✦</span>

      <div
        class="relative mx-auto max-w-2xl text-center transition duration-700 ease-out"
        :class="visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'"
      >
        <span class="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-sm font-bold text-ink shadow-sm ring-1 ring-brand/15">
          🤔 Got Questions?
        </span>

        <h2 class="font-display mt-5 text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold tracking-[-0.02em] text-ink text-balance">
          Frequently Asked
          <span class="relative inline-block">
            Questions
            <svg
              class="pointer-events-none absolute -bottom-1 left-0 w-full text-brand"
              viewBox="0 0 140 10"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 7c22-4 44-5 68-3 22 2 44 3 66-1"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
              />
            </svg>
          </span>
        </h2>

        <p class="mx-auto mt-5 max-w-[36rem] text-[clamp(0.95rem,2vw,1.125rem)] leading-relaxed text-balance text-muted">
          Everything you need to know about ChopAm before you start chopping smarter.
        </p>
      </div>

      <div
        class="relative mx-auto mt-10 max-w-[850px] space-y-3 sm:mt-12"
        role="list"
      >
        <div
          v-for="(item, index) in faqs"
          :key="item.id"
          class="overflow-hidden rounded-2xl border bg-white shadow-[0_2px_8px_rgba(40,20,0,0.06)] transition duration-700 ease-out"
          :class="[
            openId === item.id
              ? 'border-brand shadow-[0_10px_28px_rgba(255,166,0,0.16)]'
              : 'border-black/8',
            visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
          ]"
          role="listitem"
          :style="{ transitionDelay: visible ? `${index * 40}ms` : '0ms' }"
        >
          <h3 class="m-0">
            <button
              :id="`faq-trigger-${item.id}`"
              type="button"
              class="flex min-h-14 w-full items-center gap-3 px-4 py-4 text-left sm:min-h-16 sm:gap-4 sm:px-5 sm:py-5"
              :aria-expanded="openId === item.id"
              :aria-controls="`faq-panel-${item.id}`"
              @click="toggle(item.id)"
              @keydown="onKeydown($event, index)"
            >
              <span class="min-w-0 flex-1 break-words text-[0.98rem] font-bold leading-snug text-ink sm:text-[1.05rem]">
                {{ item.question }}
              </span>
              <span
                class="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow-[0_6px_14px_rgba(255,166,0,0.35)]"
                aria-hidden="true"
              >
                <svg
                  v-if="openId !== item.id"
                  class="size-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
                <svg
                  v-else
                  class="size-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                >
                  <path d="M5 12h14" />
                </svg>
              </span>
            </button>
          </h3>

          <div
            :id="`faq-panel-${item.id}`"
            role="region"
            :aria-labelledby="`faq-trigger-${item.id}`"
            class="grid transition-[grid-template-rows] duration-300 ease-out"
            :class="openId === item.id ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
          >
            <div class="min-h-0 overflow-hidden">
              <div class="border-t border-black/5 px-4 pt-0 pb-5 sm:px-5 sm:pb-6">
                <p class="pt-4 text-[0.95rem] leading-relaxed break-words text-muted sm:text-base">
                  <template v-if="item.waitlistLink">
                    Simply click the
                    <a
                      href="#join-waitlist"
                      class="font-bold text-brand underline decoration-brand/40 underline-offset-2 transition hover:text-brand-deep"
                      @click.prevent="scrollToWaitlist"
                    >Join the waitlist</a>
                    button, enter your email address and submit the form. You're all set!
                  </template>
                  <template v-else>
                    {{ item.answer }}
                  </template>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        class="relative mx-auto mt-12 max-w-md text-center transition duration-700 ease-out"
        :class="visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'"
      >
        <p class="font-display text-lg font-extrabold text-ink sm:text-xl">
          Still get question? 👀
        </p>
        <p class="mt-2 text-muted">
          We'd love to hear from you.
        </p>
        <a
          href="#contact-us"
          class="mt-5 inline-flex h-12 items-center justify-center gap-1.5 rounded-full bg-brand px-6 text-base font-bold text-white shadow-[0_10px_24px_rgba(255,166,0,0.35)] transition hover:-translate-y-0.5 hover:bg-brand-deep"
          @click.prevent="scrollToContact"
        >
          Contact Us
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { faqs } from '../data/faqs'

const openId = ref(faqs[0]?.id ?? null)
const sectionRef = ref<HTMLElement | null>(null)
const visible = ref(false)

function toggle(id: string) {
  openId.value = openId.value === id ? null : id
}

function scrollToWaitlist() {
  document.getElementById('join-waitlist')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function scrollToContact() {
  document.getElementById('contact-us')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function onKeydown(event: KeyboardEvent, index: number) {
  if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
  event.preventDefault()

  let next = index
  if (event.key === 'ArrowDown') next = Math.min(faqs.length - 1, index + 1)
  if (event.key === 'ArrowUp') next = Math.max(0, index - 1)
  if (event.key === 'Home') next = 0
  if (event.key === 'End') next = faqs.length - 1

  const target = document.getElementById(`faq-trigger-${faqs[next].id}`)
  target?.focus()
}

onMounted(() => {
  const el = sectionRef.value
  if (!el || typeof IntersectionObserver === 'undefined') {
    visible.value = true
    return
  }

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry?.isIntersecting) {
        visible.value = true
        observer.disconnect()
      }
    },
    { threshold: 0.12 },
  )

  observer.observe(el)
  onBeforeUnmount(() => observer.disconnect())
})
</script>

<style scoped>
.faq-float {
  animation: faq-float 5.2s ease-in-out infinite;
}

.faq-float-delay {
  animation: faq-float 6s ease-in-out 0.6s infinite;
}

@keyframes faq-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .faq-float,
  .faq-float-delay {
    animation: none;
  }
}
</style>
