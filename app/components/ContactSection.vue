<template>
  <section
    id="contact-us"
    ref="sectionRef"
    class="scroll-mt-28 bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
  >
    <div
      class="mx-auto grid max-w-[1200px] items-start gap-10 lg:grid-cols-2 lg:items-center lg:gap-14"
      :class="visible ? 'opacity-100' : 'opacity-0'"
    >
      <!-- Left column -->
      <div
        class="min-w-0 transition duration-700 ease-out"
        :class="visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'"
      >
        <h2 class="font-display text-[clamp(1.45rem,4.2vw,2.35rem)] font-extrabold tracking-[-0.02em]">
          <span class="inline-block -rotate-[8deg] rounded-full bg-brand px-4 py-1.5 text-white shadow-[0_8px_20px_rgba(255,166,0,0.35)] sm:px-7">
            Oya, Let's Talk!
          </span>
        </h2>

        <p class="mt-4 max-w-md text-[clamp(0.95rem,2vw,1.125rem)] leading-relaxed text-muted">
          Get a question, suggestion or something you think we should add to ChopAm? We'd love to hear from you.
        </p>

        <p class="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
          We're building ChopAm for people like you, and your feedback helps us make it better.
        </p>

        <div class="relative mx-auto mt-8 max-w-[22rem] sm:mx-0 sm:max-w-[26rem]">
          <div
            class="contact-blob absolute inset-4 -z-0 rounded-[40%] bg-brand/15 blur-0 sm:inset-6"
            aria-hidden="true"
          />
          <img
            src="/contact/chopam-contact-illustration.jpg"
            alt="Cheerful person holding a phone with chat bubbles and Nigerian food doodles"
            class="contact-float relative z-10 mx-auto h-auto w-full max-w-[16rem] object-contain drop-shadow-[0_18px_40px_rgba(255,166,0,0.22)] sm:max-w-[22rem]"
            width="440"
            height="440"
            loading="lazy"
          >
        </div>

        <ul
          v-if="contactLinks.length"
          class="mt-8 flex flex-wrap gap-3"
        >
          <li
            v-for="link in contactLinks"
            :key="link.label"
          >
            <a
              :href="link.href"
              :target="link.external ? '_blank' : undefined"
              :rel="link.external ? 'noopener noreferrer' : undefined"
              class="inline-flex items-center gap-2 rounded-full border border-black/8 bg-white px-3.5 py-2 text-sm font-semibold text-ink transition hover:border-brand/40 hover:bg-[#FFF1D6]"
              :data-contact-channel="link.channel"
            >
              <span
                class="inline-flex size-8 items-center justify-center rounded-full bg-white text-brand shadow-sm ring-1 ring-brand/15"
                aria-hidden="true"
              >
                {{ link.icon }}
              </span>
              {{ link.label }}
            </a>
          </li>
        </ul>
      </div>

      <!-- Right column: form card -->
      <div
        class="min-w-0 transition duration-700 ease-out"
        :class="visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'"
        style="transition-delay: 120ms"
      >
        <div class="rounded-[1.75rem] border border-black/5 bg-white p-4 shadow-[0_16px_48px_rgba(40,20,0,0.08)] sm:p-7 lg:p-8">
          <div
            v-if="status === 'success'"
            class="flex flex-col items-center py-6 text-center sm:py-8"
            role="status"
            aria-live="polite"
          >
            <div
              class="contact-check relative mb-5 flex size-16 items-center justify-center rounded-full bg-brand text-white shadow-[0_10px_28px_rgba(255,166,0,0.35)]"
              aria-hidden="true"
            >
              <svg
                class="size-8"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  class="contact-check-path"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <h3 class="font-display text-2xl font-extrabold text-ink sm:text-3xl">
              Message Received! 🎉
            </h3>
            <p class="mx-auto mt-3 max-w-sm leading-relaxed text-muted">
              Your message don land! Thank you for reaching out. We'll get back to you as soon as possible.
            </p>
            <button
              type="button"
              class="mt-7 inline-flex h-12 items-center justify-center rounded-full bg-brand px-6 text-base font-bold text-white shadow-[0_10px_24px_rgba(255,166,0,0.35)] transition hover:-translate-y-0.5 hover:bg-brand-deep"
              @click="resetForm"
            >
              Send Another Message
            </button>
          </div>

          <form
            v-else
            class="relative space-y-4"
            novalidate
            @submit.prevent="onSubmit"
          >
            <div>
              <h3 class="font-display text-xl font-extrabold text-ink sm:text-2xl">
                Send Us a Message
              </h3>
              <p class="mt-1.5 text-sm text-muted sm:text-base">
                We'd love to hear what's on your mind.
              </p>
            </div>

            <!-- Honeypot -->
            <div class="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
              <label for="contact-website">Website</label>
              <input
                id="contact-website"
                v-model="website"
                type="text"
                name="website"
                tabindex="-1"
                autocomplete="off"
              >
            </div>

            <div>
              <label
                for="contact-name"
                class="mb-1.5 block text-sm font-semibold text-ink"
              >Full Name</label>
              <input
                id="contact-name"
                v-model="fullName"
                type="text"
                name="fullName"
                autocomplete="name"
                required
                :disabled="submitting"
                placeholder="Enter your full name"
                class="h-12 w-full min-w-0 rounded-2xl border border-black/10 bg-white px-4 text-base text-ink outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-2 focus:ring-brand/30 disabled:opacity-70"
                :aria-invalid="Boolean(errors.fullName)"
                :aria-describedby="errors.fullName ? 'contact-name-error' : undefined"
              >
              <p
                v-if="errors.fullName"
                id="contact-name-error"
                class="mt-1.5 text-sm font-medium text-red-600"
              >
                {{ errors.fullName }}
              </p>
            </div>

            <div>
              <label
                for="contact-email"
                class="mb-1.5 block text-sm font-semibold text-ink"
              >Email Address</label>
              <input
                id="contact-email"
                v-model="email"
                type="email"
                name="email"
                autocomplete="email"
                inputmode="email"
                required
                :disabled="submitting"
                placeholder="Enter your email address"
                class="h-12 w-full min-w-0 rounded-2xl border border-black/10 bg-white px-4 text-base text-ink outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-2 focus:ring-brand/30 disabled:opacity-70"
                :aria-invalid="Boolean(errors.email)"
                :aria-describedby="errors.email ? 'contact-email-error' : undefined"
              >
              <p
                v-if="errors.email"
                id="contact-email-error"
                class="mt-1.5 text-sm font-medium text-red-600"
              >
                {{ errors.email }}
              </p>
            </div>

            <div>
              <label
                for="contact-subject"
                class="mb-1.5 block text-sm font-semibold text-ink"
              >What is this about?</label>
              <select
                id="contact-subject"
                v-model="subject"
                name="subject"
                required
                :disabled="submitting"
                class="h-12 w-full min-w-0 appearance-none rounded-2xl border border-black/10 bg-white bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat px-4 pr-10 text-base text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30 disabled:opacity-70"
                style="background-image: url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 fill=%22none%22 viewBox=%220 0 24 24%22 stroke=%22%235c5c5c%22%3E%3Cpath stroke-linecap=%22round%22 stroke-linejoin=%22round%22 stroke-width=%222%22 d=%22M19 9l-7 7-7-7%22/%3E%3C/svg%3E')"
                :aria-invalid="Boolean(errors.subject)"
              >
                <option
                  disabled
                  value=""
                >
                  Select a topic
                </option>
                <option
                  v-for="option in CONTACT_SUBJECTS"
                  :key="option"
                  :value="option"
                >
                  {{ option }}
                </option>
              </select>
              <p
                v-if="errors.subject"
                class="mt-1.5 text-sm font-medium text-red-600"
              >
                {{ errors.subject }}
              </p>
            </div>

            <div>
              <div class="mb-1.5 flex items-end justify-between gap-3">
                <label
                  for="contact-message"
                  class="block text-sm font-semibold text-ink"
                >Your Message</label>
                <span
                  class="text-xs font-medium text-muted"
                  :class="{ 'text-brand-deep': message.length > MESSAGE_MAX_LENGTH * 0.9 }"
                >
                  {{ message.length }}/{{ MESSAGE_MAX_LENGTH }}
                </span>
              </div>
              <textarea
                id="contact-message"
                v-model="message"
                name="message"
                required
                :disabled="submitting"
                rows="5"
                :maxlength="MESSAGE_MAX_LENGTH"
                placeholder="Tell us how we can help..."
                class="min-h-[140px] w-full min-w-0 resize-y rounded-2xl border border-black/10 bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-2 focus:ring-brand/30 disabled:opacity-70"
                :aria-invalid="Boolean(errors.message)"
                :aria-describedby="errors.message ? 'contact-message-error' : 'contact-privacy'"
              />
              <p
                v-if="errors.message"
                id="contact-message-error"
                class="mt-1.5 text-sm font-medium text-red-600"
              >
                {{ errors.message }}
              </p>
            </div>

            <p
              id="contact-privacy"
              class="text-xs leading-relaxed text-muted"
            >
              We'll only use your details to respond to this enquiry. We won't add you to the waitlist unless you join separately.
            </p>

            <p
              v-if="formError"
              class="text-sm font-medium text-red-600"
              role="alert"
            >
              {{ formError }}
            </p>

            <button
              type="submit"
              class="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 text-base font-bold text-white shadow-[0_10px_24px_rgba(255,166,0,0.35)] transition hover:-translate-y-0.5 hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              :disabled="submitting"
            >
              <svg
                v-if="submitting"
                class="size-5 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="3"
                />
                <path
                  class="opacity-90"
                  d="M4 12a8 8 0 018-8"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                />
              </svg>
              <span>{{ submitting ? 'Sending…' : 'Send Message' }}</span>
              <span
                v-if="!submitting"
                aria-hidden="true"
              >→</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  CONTACT_SUBJECTS,
  MESSAGE_MAX_LENGTH,
  MESSAGE_MIN_LENGTH,
} from '../data/contact'

const config = useRuntimeConfig()

type FieldErrors = {
  fullName?: string
  email?: string
  subject?: string
  message?: string
}

const sectionRef = ref<HTMLElement | null>(null)
const visible = ref(false)
const status = ref<'idle' | 'success'>('idle')
const submitting = ref(false)
const formError = ref('')
const errors = reactive<FieldErrors>({})

const fullName = ref('')
const email = ref('')
const subject = ref('')
const message = ref('')
const website = ref('')

const contactLinks = computed(() => {
  const links: Array<{ label: string, href: string, icon: string, channel: string, external?: boolean }> = []
  const emailAddr = String(config.public.contactEmail || '').trim()
  const whatsapp = String(config.public.contactWhatsapp || '').trim()
  const instagram = String(config.public.contactInstagram || '').trim()
  const twitter = String(config.public.contactTwitter || '').trim()
  const tiktok = String(config.public.contactTiktok || '').trim()

  if (emailAddr) {
    links.push({ label: emailAddr, href: `mailto:${emailAddr}`, icon: '✉️', channel: 'email' })
  }
  if (whatsapp) {
    const digits = whatsapp.replace(/[^\d]/g, '')
    links.push({
      label: 'WhatsApp',
      href: `https://wa.me/${digits}`,
      icon: '💬',
      channel: 'whatsapp',
      external: true,
    })
  }
  if (instagram) {
    const handle = instagram.replace(/^@/, '')
    links.push({
      label: 'Instagram',
      href: instagram.startsWith('http') ? instagram : `https://instagram.com/${handle}`,
      icon: '📸',
      channel: 'instagram',
      external: true,
    })
  }
  if (twitter) {
    const handle = twitter.replace(/^@/, '')
    links.push({
      label: 'X',
      href: twitter.startsWith('http') ? twitter : `https://x.com/${handle}`,
      icon: '𝕏',
      channel: 'x',
      external: true,
    })
  }
  if (tiktok) {
    const handle = tiktok.replace(/^@/, '')
    links.push({
      label: 'TikTok',
      href: tiktok.startsWith('http') ? tiktok : `https://www.tiktok.com/@${handle}`,
      icon: '🎵',
      channel: 'tiktok',
      external: true,
    })
  }

  return links
})

function clearErrors() {
  errors.fullName = undefined
  errors.email = undefined
  errors.subject = undefined
  errors.message = undefined
  formError.value = ''
}

function validateClient() {
  clearErrors()
  let ok = true

  if (!fullName.value.trim()) {
    errors.fullName = 'Please enter your name.'
    ok = false
  }

  const trimmedEmail = email.value.trim()
  if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.'
    ok = false
  }

  if (!subject.value) {
    errors.subject = 'Please select a topic.'
    ok = false
  }

  if (message.value.trim().length < MESSAGE_MIN_LENGTH) {
    errors.message = 'Please tell us a little more.'
    ok = false
  }

  return ok
}

function resetForm() {
  status.value = 'idle'
  clearErrors()
}

async function onSubmit() {
  if (submitting.value) return
  if (!validateClient()) return

  submitting.value = true
  formError.value = ''

  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        fullName: fullName.value,
        email: email.value,
        subject: subject.value,
        message: message.value,
        website: website.value,
      },
    })

    fullName.value = ''
    email.value = ''
    subject.value = ''
    message.value = ''
    website.value = ''
    status.value = 'success'
  }
  catch (error: unknown) {
    const err = error as { statusCode?: number, data?: { statusMessage?: string, statusCode?: number } }
    const messageText = String(err?.data?.statusMessage || '')
    const statusCode = err?.statusCode || err?.data?.statusCode

    if (/valid email/i.test(messageText)) {
      errors.email = 'Please enter a valid email address.'
    }
    else if (/enter your name/i.test(messageText)) {
      errors.fullName = 'Please enter your name.'
    }
    else if (/little more/i.test(messageText)) {
      errors.message = 'Please tell us a little more.'
    }
    else if (statusCode === 429) {
      formError.value = 'Too many attempts. Please wait a moment and try again.'
    }
    else if (statusCode === 503 || /not configured|MONGODB/i.test(messageText)) {
      formError.value = 'Something went wrong. Please try again.'
    }
    else {
      formError.value = messageText || 'Something went wrong. Please try again.'
    }
  }
  finally {
    submitting.value = false
  }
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
    { threshold: 0.1 },
  )

  observer.observe(el)
  onBeforeUnmount(() => observer.disconnect())
})
</script>

<style scoped>
.contact-float {
  animation: contact-float 5.6s ease-in-out infinite;
}

.contact-blob {
  animation: contact-blob 7s ease-in-out infinite;
}

.contact-check-path {
  stroke-dasharray: 28;
  stroke-dashoffset: 28;
  animation: contact-check 0.55s ease forwards 0.1s;
}

@keyframes contact-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes contact-blob {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.04);
  }
}

@keyframes contact-check {
  to {
    stroke-dashoffset: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .contact-float,
  .contact-blob,
  .contact-check-path {
    animation: none;
  }

  .contact-check-path {
    stroke-dashoffset: 0;
  }
}
</style>
