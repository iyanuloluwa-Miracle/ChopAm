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

          <Transition name="waitlist-state" mode="out-in">
            <!-- Success -->
            <div
              v-if="status === 'success'"
              key="success"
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

              <div class="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-[#E8F8EF] text-[#1F9D57] ring-4 ring-[#E8F8EF]/80">
                <svg class="waitlist-check size-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12.5 9.5 17 19 7.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>

              <h3 class="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                You're on the list! 🎉
              </h3>
              <p class="mx-auto mt-3 max-w-md text-muted leading-relaxed">
                Welcome to ChopAm! We'll keep you updated as we get closer to launch.
              </p>
              <p class="mt-4 text-sm font-semibold text-brand">
                {{ successCountLine }}
              </p>

              <div class="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  :href="whatsappShareUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-base font-bold text-white shadow-[0_10px_24px_rgba(37,211,102,0.35)] transition hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/50"
                  data-share-channel="whatsapp"
                >
                  Invite Your Friends
                </a>
                <button
                  type="button"
                  class="inline-flex h-12 items-center justify-center rounded-full border border-black/10 bg-white px-6 text-base font-bold text-ink transition hover:border-brand/40 hover:bg-[#FFF1D6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                  data-share-channel="copy_link"
                  @click="copyShareLink"
                >
                  {{ copyLabel }}
                </button>
              </div>
              <div class="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm font-semibold">
                <a
                  :href="linkedinShareUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-ink underline decoration-black/20 underline-offset-2 transition hover:text-brand-deep"
                  data-share-channel="linkedin"
                >
                  Share on LinkedIn
                </a>
                <a
                  :href="xShareUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-ink underline decoration-black/20 underline-offset-2 transition hover:text-brand-deep"
                  data-share-channel="x"
                >
                  Share on X
                </a>
              </div>
            </div>

            <!-- Duplicate -->
            <div
              v-else-if="status === 'duplicate'"
              key="duplicate"
              class="relative mt-8 rounded-3xl bg-[#FFF6E0] px-5 py-8 shadow-[0_10px_30px_rgba(40,20,0,0.08)] ring-1 ring-brand/20 sm:px-8"
              role="status"
              aria-live="polite"
            >
              <div class="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-white text-2xl shadow-sm">
                😄
              </div>
              <h3 class="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                You're already on the list! 😊
              </h3>
              <p class="mx-auto mt-3 max-w-md text-muted leading-relaxed">
                We can't wait to have you on board.
              </p>
              <button
                type="button"
                class="mt-6 inline-flex h-12 items-center justify-center rounded-full border border-brand/30 bg-white px-6 text-base font-bold text-ink transition hover:bg-[#FFF1D6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                @click="resetToIdle"
              >
                Use another email
              </button>
            </div>

            <!-- Form: idle, loading, error -->
            <form
              v-else
              key="form"
              class="mt-8 space-y-4"
              novalidate
              :aria-busy="status === 'loading'"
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
                  :disabled="status === 'loading'"
                  placeholder="Enter your email address"
                  class="h-14 w-full min-w-0 shrink-0 rounded-full border border-black/10 bg-white px-5 text-base text-ink shadow-sm outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-2 focus:ring-brand/30 disabled:opacity-70 md:flex-1"
                  :aria-invalid="status === 'error'"
                  :aria-describedby="describedBy"
                  @input="onEmailInput"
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
                  class="hero-cta group inline-flex h-14 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand to-[#f08c00] px-7 text-base font-bold text-white shadow-[0_12px_28px_rgba(255,166,0,0.38)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_16px_34px_rgba(255,166,0,0.48)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 disabled:pointer-events-none disabled:opacity-70 md:w-auto md:min-w-[14.5rem]"
                  :disabled="status === 'loading'"
                >
                  <span
                    v-if="status === 'loading'"
                    class="size-5 shrink-0 animate-spin rounded-full border-2 border-white/30 border-t-white"
                    aria-hidden="true"
                  />
                  <template v-if="status === 'loading'">
                    Joining waitlist...
                  </template>
                  <template v-else>
                    Join the waitlist
                    <span class="hero-cta-arrow inline-block transition-transform duration-300" aria-hidden="true">→</span>
                  </template>
                </button>
              </div>

              <p
                v-if="status === 'loading'"
                class="text-sm font-medium text-muted"
                role="status"
                aria-live="polite"
              >
                Hold on, we dey save your spot! 🍲
              </p>

              <div
                v-if="status === 'error' && formError"
                id="waitlist-error"
                class="waitlist-error mx-auto flex max-w-xl items-start gap-2 rounded-2xl bg-red-50 px-4 py-3 text-left text-sm font-medium text-red-700"
                role="alert"
              >
                <svg class="mt-0.5 size-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.72-1.36 3.485 0l6.518 11.59c.75 1.334-.213 2.986-1.742 2.986H3.48c-1.53 0-2.492-1.652-1.743-2.986L8.257 3.1zM11 14a1 1 0 1 0-2 0 1 1 0 0 0 2 0zm-1-2a1 1 0 0 1-1-1V8a1 1 0 1 1 2 0v3a1 1 0 0 1-1 1z" clip-rule="evenodd" />
                </svg>
                <span class="min-w-0 break-words">{{ formError }}</span>
              </div>

              <p id="waitlist-consent" class="text-xs leading-relaxed text-muted/90 sm:text-sm">
                By joining, you agree to receive ChopAm launch and <span class="whitespace-nowrap">early-access</span> updates by email. You can unsubscribe anytime.
              </p>

              <p class="text-sm font-medium text-muted">
                No spam, just good food and exciting updates. 💛
              </p>
            </form>
          </Transition>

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
import { WAITLIST_CODES } from '../../shared/waitlist'

const { track } = useAnalytics()

type WaitlistStatus =
  | 'idle'
  | 'loading'
  | 'error'
  | 'duplicate'
  | 'success'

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
  countError,
} = useWaitlist()

await fetchCount()

const email = ref('')
const honeypot = ref('')
const formError = ref('')
const status = ref<WaitlistStatus>('idle')
const emailInput = ref<HTMLInputElement | null>(null)
const showConfetti = ref(false)
const displayCount = ref(count.value)
const copyLabel = ref('Copy Link')
let copyTimer: ReturnType<typeof setTimeout> | null = null
let confettiTimer: ReturnType<typeof setTimeout> | null = null

const confettiPieces = Array.from({ length: 18 }, (_, id) => ({
  id,
  style: {
    left: `${8 + (id * 5) % 84}%`,
    backgroundColor: id % 3 === 0 ? '#ffa600' : id % 3 === 1 ? '#ff8c00' : '#ffe0a3',
    animationDelay: `${(id % 6) * 0.08}s`,
    animationDuration: `${0.9 + (id % 4) * 0.15}s`,
  },
}))

const shareUrl = SITE_URL

const whatsappShareUrl = computed(() => {
  const text = `I just joined the ChopAm waitlist! 🍲\n\nNo more wondering wetin to cook every week.\n\nPlan your meals, manage your food budget and get your market list in one place.\n\nJoin me here:\n${shareUrl}`
  return `https://wa.me/?text=${encodeURIComponent(text)}`
})

const linkedinShareUrl = computed(() => {
  return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`
})

const xShareUrl = computed(() => {
  const text = 'Join me on the ChopAm waitlist. Never stress about what to eat again.'
  return `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(text)}`
})

const describedBy = computed(() => {
  if (status.value === 'error') return 'waitlist-error'
  return 'waitlist-consent'
})

const successCountLine = computed(() => {
  if (count.value <= 0) {
    return 'You\'re now part of the ChopAm waitlist!'
  }
  if (count.value === 1) {
    return 'You\'re the first person on the ChopAm waitlist!'
  }
  return `You're now part of ${formatCount(count.value)} people waiting for ChopAm!`
})

const animatedCountLabel = computed(() => {
  if (countError.value && displayCount.value === 0) {
    return 'Join the ChopAm waitlist! 💛'
  }
  if (!hasFetched.value && displayCount.value === 0) {
    return 'Join the ChopAm waitlist! 💛'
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

  if (!import.meta.client || reduceMotion) {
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

function onEmailInput() {
  if (status.value === 'error') {
    formError.value = ''
    status.value = 'idle'
  }
}

function resetToIdle() {
  email.value = ''
  formError.value = ''
  status.value = 'idle'
  focusEmailInput()
}

function readErrorPayload(error: unknown) {
  const err = error as {
    statusCode?: number
    status?: number
    name?: string
    message?: string
    data?: {
      code?: string
      message?: string
      statusCode?: number
      statusMessage?: string
      data?: { code?: string, message?: string }
    }
  }

  const nested = err?.data?.data
  return {
    statusCode: err?.statusCode || err?.status || err?.data?.statusCode,
    code: nested?.code || err?.data?.code,
    message: nested?.message || err?.data?.message || err?.data?.statusMessage || err?.message || '',
    name: err?.name || '',
  }
}

function mapSubmitError(error: unknown) {
  const payload = readErrorPayload(error)
  const code = payload.code
  const statusCode = payload.statusCode
  const message = payload.message

  if (code === WAITLIST_CODES.EMPTY_EMAIL) {
    return 'Please enter your email address.'
  }
  if (code === WAITLIST_CODES.INVALID_EMAIL || /valid email/i.test(message)) {
    return 'That email no look correct. Please check am again.'
  }
  if (code === WAITLIST_CODES.RATE_LIMITED || statusCode === 429) {
    return 'Easy there! Please wait a moment before trying again.'
  }
  return 'Something went wrong. Please try again.'
}

async function copyShareLink() {
  const markCopied = () => {
    copyLabel.value = 'Link copied! ✓'
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copyLabel.value = 'Copy Link'
    }, 1800)
  }

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(shareUrl)
      markCopied()
      return
    }
  }
  catch {
    // Clipboard API can be blocked; fall through to a temporary textarea.
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = shareUrl
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.left = '-9999px'
    document.body.appendChild(textarea)
    textarea.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)
    if (copied) {
      markCopied()
    }
  }
  catch {
    copyLabel.value = 'Copy Link'
  }
}

async function onSubmit() {
  if (status.value === 'loading') return

  formError.value = ''

  const trimmed = email.value.trim()
  if (!trimmed) {
    formError.value = 'Please enter your email address.'
    status.value = 'error'
    track('waitlist_signup_error', { reason: 'empty_email' })
    return
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    formError.value = 'That email no look correct. Please check am again.'
    status.value = 'error'
    track('waitlist_signup_error', { reason: 'invalid_email' })
    return
  }

  status.value = 'loading'
  track('waitlist_submit', { form: 'waitlist' })

  try {
    const result = await joinWaitlist({
      email: trimmed,
      consent: true,
      source: 'waitlist-section',
      website: honeypot.value,
    })

    if (honeypot.value) {
      status.value = 'success'
      return
    }

    if (result.code === WAITLIST_CODES.ALREADY_REGISTERED) {
      status.value = 'duplicate'
      track('waitlist_duplicate', { form: 'waitlist' })
      return
    }

    if (result.code !== WAITLIST_CODES.JOINED) {
      formError.value = 'Something went wrong. Please try again.'
      status.value = 'error'
      track('waitlist_signup_error', { reason: 'unexpected_response' })
      return
    }

    status.value = 'success'
    track('waitlist_signup_success', { form: 'waitlist' })
    showConfetti.value = true
    if (confettiTimer) clearTimeout(confettiTimer)
    confettiTimer = setTimeout(() => {
      showConfetti.value = false
    }, 1600)
  }
  catch (error: unknown) {
    const payload = readErrorPayload(error)
    formError.value = mapSubmitError(error)
    status.value = 'error'
    track('waitlist_signup_error', {
      reason: String(payload.code || payload.statusCode || 'request_failed'),
    })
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
  if (copyTimer) clearTimeout(copyTimer)
  if (confettiTimer) clearTimeout(confettiTimer)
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

@keyframes waitlist-check-draw {
  from {
    stroke-dashoffset: 24;
  }
  to {
    stroke-dashoffset: 0;
  }
}

.waitlist-confetti {
  animation-name: waitlist-confetti-fall;
  animation-timing-function: ease-out;
  animation-fill-mode: forwards;
}

.waitlist-check path {
  stroke-dasharray: 24;
  stroke-dashoffset: 24;
  animation: waitlist-check-draw 0.3s ease forwards;
}

.waitlist-error {
  animation: waitlist-rise 0.25s ease;
}

.waitlist-state-enter-active,
.waitlist-state-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.waitlist-state-enter-from,
.waitlist-state-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

@keyframes waitlist-rise {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .waitlist-confetti,
  .waitlist-check path,
  .waitlist-error,
  .waitlist-state-enter-active,
  .waitlist-state-leave-active {
    animation: none;
    transition: none;
    opacity: 1;
    transform: none;
    stroke-dashoffset: 0;
  }
}
</style>
