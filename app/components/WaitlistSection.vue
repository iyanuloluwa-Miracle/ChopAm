<template>
  <section
    id="join-waitlist"
    class="scroll-mt-28 bg-white px-4 py-12 pb-28 sm:px-6 sm:py-16 sm:pb-24 lg:px-8 lg:py-20"
  >
    <div class="relative mx-auto max-w-[1200px]">
      <div
        class="relative overflow-clip rounded-[2rem] border border-black/8 bg-white px-4 py-10 shadow-[0_12px_32px_rgba(0,0,0,0.06)] sm:rounded-[2.5rem] sm:px-8 sm:py-12 lg:px-14 lg:py-14"
      >
        <!-- Edge decorations -->
        <span class="pointer-events-none absolute top-3 left-3 text-2xl leading-none opacity-70 sm:top-9 sm:left-9 sm:text-3xl" aria-hidden="true">🍲</span>
        <span class="pointer-events-none absolute top-4 right-3 text-xl leading-none opacity-60 sm:top-10 sm:right-12 sm:text-2xl" aria-hidden="true">🍌</span>
        <span class="pointer-events-none absolute bottom-8 left-8 hidden text-2xl leading-none opacity-55 sm:block" aria-hidden="true">🍅</span>
        <span class="pointer-events-none absolute right-8 bottom-10 text-xl leading-none opacity-55 sm:text-2xl" aria-hidden="true">🌶️</span>
        <span class="pointer-events-none absolute top-1/2 left-3 hidden -translate-y-1/2 text-xl opacity-40 lg:block" aria-hidden="true">🛒</span>
        <span class="pointer-events-none absolute top-[18%] right-[18%] text-brand/70" aria-hidden="true">✦</span>
        <span class="pointer-events-none absolute bottom-[22%] left-[20%] text-brand/50" aria-hidden="true">✧</span>

        <div class="relative mx-auto max-w-2xl text-center">
          <h2 class="font-display mt-3 mb-8 flex justify-center px-3 text-[clamp(1.35rem,3.6vw,2.15rem)] font-extrabold tracking-[-0.02em] sm:mt-1 sm:mb-16">
            <span class="inline-block max-w-full -rotate-[8deg] rounded-[1.75rem] bg-brand px-5 py-2.5 text-center leading-[1.15] text-white shadow-[0_8px_20px_rgba(255,166,0,0.35)] sm:rounded-full sm:px-7 sm:py-3">
              Make We Plan
              <br class="sm:hidden">
              Your Next Chop!
            </span>
          </h2>

          <p class="mx-auto mt-2 max-w-xl text-[clamp(0.95rem,2vw,1.125rem)] leading-relaxed text-muted text-balance">
            No more wondering wetin to cook or spending beyond your budget. Join the waitlist and be among the first to experience ChopAm.
          </p>

          <!-- Success -->
          <div
            v-if="status === 'success'"
            class="relative mt-8 rounded-3xl bg-white/90 px-5 py-8 shadow-[0_10px_30px_rgba(40,20,0,0.08)] ring-1 ring-brand/10 sm:px-8"
            role="status"
            aria-live="polite"
          >
            <div
              v-if="showConfetti"
              class="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
              aria-hidden="true"
            >
              <span
                v-for="piece in confettiPieces"
                :key="piece.id"
                class="waitlist-confetti absolute top-0 size-2 rounded-sm"
                :style="piece.style"
              />
            </div>

            <h3 class="font-display text-2xl font-extrabold text-ink sm:text-3xl">
              You don enter! 🎉
            </h3>
            <p class="mx-auto mt-3 max-w-md text-muted leading-relaxed">
              Welcome to the ChopAm family! We'll let you know as soon as we're ready. Get ready to chop better and spend smarter.
            </p>
            <p class="mt-4 text-sm font-semibold text-brand">
              {{ socialProofLine }}
            </p>

            <a
              :href="whatsappShareUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-base font-bold text-white shadow-[0_10px_24px_rgba(37,211,102,0.35)] transition hover:-translate-y-0.5 hover:brightness-105"
            >
              Invite Your Friends
            </a>
          </div>

          <!-- Form -->
          <form
            v-else
            class="mt-8 space-y-4"
            novalidate
            @submit.prevent="onSubmit"
          >
            <div class="flex flex-col gap-3 md:flex-row md:items-stretch">
              <label class="sr-only" for="waitlist-email">Email address</label>
              <input
                id="waitlist-email"
                ref="emailInput"
                v-model="email"
                type="email"
                name="email"
                autocomplete="email"
                inputmode="email"
                required
                :disabled="submitting"
                placeholder="Enter your email address"
                class="h-14 w-full min-w-0 shrink-0 rounded-full border border-black/10 bg-white px-5 text-base text-ink shadow-sm outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-2 focus:ring-brand/30 disabled:opacity-70 md:flex-1"
                :aria-invalid="Boolean(formError)"
                :aria-describedby="formError ? 'waitlist-error' : 'waitlist-consent'"
                @keydown.enter.prevent="onSubmit"
              >

              <!-- Honeypot -->
              <input
                v-model="honeypot"
                type="text"
                name="website"
                tabindex="-1"
                autocomplete="off"
                class="absolute -left-[9999px] h-0 w-0 opacity-0"
                aria-hidden="true"
              >

              <button
                type="submit"
                class="hero-cta group inline-flex h-14 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand to-[#f08c00] px-7 text-base font-bold text-white shadow-[0_12px_28px_rgba(255,166,0,0.38)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_16px_34px_rgba(255,166,0,0.48)] disabled:pointer-events-none disabled:opacity-70 md:w-auto md:min-w-[12.5rem]"
                :disabled="submitting"
              >
                <span
                  v-if="submitting"
                  class="size-5 animate-spin rounded-full border-2 border-white/30 border-t-white"
                  aria-hidden="true"
                />
                <template v-else>
                  Join the waitlist
                  <span class="hero-cta-arrow inline-block transition-transform duration-300" aria-hidden="true">→</span>
                </template>
              </button>
            </div>

            <p
              v-if="formError"
              id="waitlist-error"
              class="text-sm font-medium text-red-600"
              role="alert"
            >
              {{ formError }}
            </p>

            <p id="waitlist-consent" class="text-xs leading-relaxed text-muted/90 sm:text-sm">
              By joining, you agree to receive ChopAm launch and <span class="whitespace-nowrap">early-access</span> updates by email. You can unsubscribe anytime.
            </p>

            <p class="text-sm font-medium text-muted">
              No spam, just good food and exciting updates. 💛
            </p>
          </form>

          <!-- Live counter -->
          <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <div class="flex -space-x-2" aria-hidden="true">
              <img
                v-for="avatar in avatars"
                :key="avatar.seed"
                :src="avatar.src"
                alt=""
                width="48"
                height="48"
                class="size-12 rounded-full border-2 border-white bg-[#FFF1D6] object-cover shadow-sm"
              >
            </div>
            <p class="max-w-full px-2 text-center text-sm font-semibold break-words text-ink sm:text-base" aria-live="polite">
              <span class="inline-block tabular-nums transition-all duration-300">{{ animatedCountLabel }}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Avatar, Style } from '@dicebear/core'
import avataaars from '@dicebear/styles/avataaars.json'

const avatarStyle = new Style(avataaars)

const avatars = [
  { seed: 'chopam-ada', background: '#ffe0a3', skin: '#614335', hair: '#2c1b18', top: 'bob' },
  { seed: 'chopam-tunde', background: '#fff1d6', skin: '#ae5d29', hair: '#2c1b18', top: 'shortWaved' },
  { seed: 'chopam-chioma', background: '#ffe8d6', skin: '#614335', hair: '#2c1b18', top: 'fro' },
  { seed: 'chopam-kemi', background: '#e8f8ef', skin: '#d08b5b', hair: '#4a312c', top: 'hijab' },
].map(person => ({
  seed: person.seed,
  src: new Avatar(avatarStyle, {
    seed: person.seed,
    backgroundColor: [person.background],
    skinColor: [person.skin],
    hairColor: [person.hair],
    topVariant: [person.top],
    tags: ['mood:positive'],
    eyebrowsVariant: ['default', 'defaultNatural', 'raisedExcited', 'raisedExcitedNatural', 'flatNatural'],
    eyesVariant: ['happy', 'default', 'wink'],
    mouthVariant: ['smile', 'twinkle', 'default'],
    accessoriesVariant: ['round', 'prescription01', 'prescription02', 'wayfarers'],
    accessoriesProbability: 25,
    facialHairProbability: 0,
    clothesGraphicProbability: 0,
    borderRadius: 50,
  }).toDataUri(),
}))

const {
  count,
  formatCount,
  fetchCount,
  joinWaitlist,
  startPolling,
  hasFetched,
} = useWaitlist()

const email = ref('')
const honeypot = ref('')
const submitting = ref(false)
const formError = ref('')
const status = ref<'idle' | 'success'>('idle')
const emailInput = ref<HTMLInputElement | null>(null)
const showConfetti = ref(false)
const displayCount = ref(0)

const confettiPieces = Array.from({ length: 18 }, (_, id) => ({
  id,
  style: {
    left: `${8 + (id * 5) % 84}%`,
    backgroundColor: id % 3 === 0 ? '#ffa600' : id % 3 === 1 ? '#ff8c00' : '#ffe0a3',
    animationDelay: `${(id % 6) * 0.08}s`,
    animationDuration: `${0.9 + (id % 4) * 0.15}s`,
  },
}))

const siteUrl = computed(() => {
  if (import.meta.client) return window.location.origin
  return 'https://chopam.app'
})

const whatsappShareUrl = computed(() => {
  const text = `I just joined the ChopAm waitlist! 🍲\nPlan your meals, manage your food budget and know exactly wetin to buy for market.\n\nJoin me here: ${siteUrl.value}`
  return `https://wa.me/?text=${encodeURIComponent(text)}`
})

const socialProofLine = computed(() => {
  if (!hasFetched.value && count.value === 0) {
    return 'Be the first to join the ChopAm family! 💛'
  }
  if (count.value === 0) {
    return 'Be the first to join the ChopAm family! 💛'
  }
  if (count.value === 1) {
    return '1 person don join already! 🎉'
  }
  return `${formatCount(count.value)} people don join already! 🎉`
})

const animatedCountLabel = computed(() => {
  if (!hasFetched.value && displayCount.value === 0) {
    return 'Be the first to join the ChopAm family! 💛'
  }
  if (displayCount.value === 0) {
    return 'Be the first to join the ChopAm family! 💛'
  }
  if (displayCount.value === 1) {
    return '1 person don join already! 🎉'
  }
  return `${formatCount(displayCount.value)} people don join already! 🎉`
})

watch(count, (next) => {
  animateCount(displayCount.value, next)
}, { immediate: true })

function animateCount(from: number, to: number) {
  if (from === to) {
    displayCount.value = to
    return
  }

  const reduceMotion = import.meta.client
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reduceMotion) {
    displayCount.value = to
    return
  }

  const start = performance.now()
  const duration = 500
  const diff = to - from

  const tick = (now: number) => {
    const progress = Math.min(1, (now - start) / duration)
    displayCount.value = Math.round(from + diff * progress)
    if (progress < 1) requestAnimationFrame(tick)
  }

  requestAnimationFrame(tick)
}

function focusEmailInput() {
  nextTick(() => {
    emailInput.value?.focus({ preventScroll: true })
  })
}

function onHashFocus() {
  if (import.meta.client && window.location.hash === '#join-waitlist') {
    focusEmailInput()
  }
}

async function onSubmit() {
  formError.value = ''

  if (honeypot.value) {
    status.value = 'success'
    return
  }

  const trimmed = email.value.trim()
  if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    formError.value = 'Please enter a valid email address.'
    return
  }

  submitting.value = true

  try {
    await joinWaitlist({
      email: trimmed,
      consent: true,
      source: 'waitlist-section',
    })
    status.value = 'success'
    showConfetti.value = true
    setTimeout(() => {
      showConfetti.value = false
    }, 1600)
  }
  catch (error: unknown) {
    const err = error as { statusCode?: number, data?: { statusMessage?: string, statusCode?: number } }
    const message = String(err?.data?.statusMessage || '')
    const statusCode = err?.statusCode || err?.data?.statusCode

    if (/valid email/i.test(message)) {
      formError.value = 'Please enter a valid email address.'
    }
    else if (/consent/i.test(message)) {
      formError.value = message
    }
    else if (statusCode === 503 || /MONGODB_URI|DATABASE_URL|not configured/i.test(message)) {
      formError.value = 'Waitlist is temporarily unavailable. Please try again later.'
    }
    else if (statusCode === 429) {
      formError.value = 'Too many attempts. Please wait a moment and try again.'
    }
    else {
      formError.value = 'Something went wrong. Please try again.'
    }
  }
  finally {
    submitting.value = false
  }
}

onMounted(async () => {
  await fetchCount()
  startPolling()
  onHashFocus()

  window.addEventListener('hashchange', onHashFocus)

  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null
    const anchor = target?.closest?.('a[href="#join-waitlist"], a[href$="#join-waitlist"]')
    if (anchor) {
      setTimeout(focusEmailInput, 350)
    }
  })
})

onBeforeUnmount(() => {
  if (import.meta.client) {
    window.removeEventListener('hashchange', onHashFocus)
  }
})

defineExpose({ focusEmailInput })
</script>

<style scoped>
@keyframes waitlist-confetti-fall {
  0% {
    transform: translateY(-10%) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(220%) rotate(220deg);
    opacity: 0;
  }
}

.waitlist-confetti {
  animation-name: waitlist-confetti-fall;
  animation-timing-function: ease-out;
  animation-fill-mode: forwards;
}

@media (prefers-reduced-motion: reduce) {
  .waitlist-confetti {
    animation: none;
    opacity: 0;
  }
}
</style>
