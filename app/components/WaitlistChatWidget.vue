<template>
  <div class="pointer-events-none fixed right-4 bottom-4 z-[60] flex flex-col items-end gap-2 sm:right-6 sm:bottom-6">
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="translate-y-3 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="translate-y-2 opacity-0"
    >
      <button
        v-if="visible && !minimized"
        type="button"
        class="pointer-events-auto w-[min(100vw-2rem,20rem)] rounded-2xl border border-black/5 bg-white p-3.5 text-left shadow-[0_14px_40px_rgba(40,20,0,0.14)]"
        @click="scrollToWaitlist"
      >
        <div class="flex items-start gap-3">
          <span class="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-[#FFF1D6] text-xl">
            <img src="/chopam-logo.png" alt="" class="size-7 object-contain" width="28" height="28">
            <span
              v-if="hasFetched"
              class="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-[#25D366] ring-2 ring-white"
              :class="{ 'animate-pulse': hasFetched }"
              aria-hidden="true"
            />
          </span>

          <div class="min-w-0 flex-1">
            <p class="text-sm font-bold text-ink">
              🍲 {{ bubbleCountLine }}
            </p>
            <p class="mt-0.5 text-xs font-medium text-muted">
              Make you no carry last 😋
            </p>
          </div>

          <button
            type="button"
            class="rounded-full p-1 text-muted transition hover:bg-black/5 hover:text-ink"
            aria-label="Close waitlist notification"
            @click.stop="dismiss"
          >
            <svg class="size-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M4 4l8 8M12 4L4 12" stroke-linecap="round" />
            </svg>
          </button>
        </div>
      </button>
    </Transition>

    <button
      v-if="visible && minimized"
      type="button"
      class="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-black/5 bg-white px-3.5 py-2.5 text-sm font-bold text-ink shadow-[0_10px_28px_rgba(40,20,0,0.12)]"
      aria-label="Open waitlist notification"
      @click="minimized = false"
    >
      <span class="text-base">🍲</span>
      Join waitlist
    </button>
  </div>
</template>

<script setup lang="ts">
const { count, formatCount, fetchCount, hasFetched, startPolling } = useWaitlist()

const visible = ref(false)
const minimized = ref(false)
const dismissed = useState('waitlist-chat-dismissed', () => false)

const bubbleCountLine = computed(() => {
  if (!hasFetched.value || count.value === 0) {
    return 'Be first to join!'
  }
  if (count.value === 1) {
    return '1 person don join!'
  }
  return `${formatCount(count.value)} people don join!`
})

function dismiss() {
  dismissed.value = true
  minimized.value = true
}

function scrollToWaitlist() {
  const el = document.getElementById('join-waitlist')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.replaceState(null, '', '#join-waitlist')
  }
  const input = document.getElementById('waitlist-email') as HTMLInputElement | null
  setTimeout(() => input?.focus(), 400)
}

onMounted(async () => {
  if (dismissed.value) {
    minimized.value = true
  }

  await fetchCount()
  startPolling()

  window.setTimeout(() => {
    visible.value = true
  }, 2800)
})
</script>
