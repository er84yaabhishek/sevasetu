<script setup lang="ts">
import { useChat } from '@ai-sdk/vue'

const { isOpen } = useChatWidget()
const { t } = useLocale()
const config = useRuntimeConfig()

// Admin / WhatsApp handoff config (runtimeConfig.public in nuxt.config.ts)
const ownerName = computed(() => String(config.public.ownerName || 'Ashutosh Tiwari'))
const whatsappNumber = computed(() => String(config.public.whatsappNumber || '916392576716').replace(/\D/g, ''))

const input = ref('')
const messagesEl = ref<HTMLElement | null>(null)
const inputEl = ref<HTMLTextAreaElement | null>(null)

const { messages, sendMessage, status, error, stop, regenerate } = useChat({
  onError: (err) => console.error('[chat]', err)
})

const isBusy = computed(() => status.value === 'submitted' || status.value === 'streaming')

// The SDK puts the raw response body into error.message, which for our API is
// JSON like { "statusMessage": "...", "message": "..." }. Show the clean text.
const errorText = computed(() => {
  const raw = error.value?.message || ''
  try {
    const parsed = JSON.parse(raw) as { statusMessage?: string; message?: string }
    return parsed.statusMessage || parsed.message || raw
  } catch {
    return raw || 'Unknown error'
  }
})

// Suggestion chips follow the selected site language (see app/i18n/translations.ts)
const suggestions = computed(() => t.value.chat.suggestions)

// Ready-to-show WhatsApp handoff labels with {owner} filled in
const waHelpText = computed(() => t.value.chat.waHelp.replace('{owner}', ownerName.value))
const waCtaText = computed(() => t.value.chat.waCta.replace('{owner}', ownerName.value))
const waPanelText = computed(() => t.value.chat.waPanelText.replace('{owner}', ownerName.value))

// Static hosting (GitHub Pages) has no /api/chat server route: NUXT_PUBLIC_CHAT_API_ENABLED=false
// makes the widget a WhatsApp-only assistant (tap a question -> opens WhatsApp with it prefilled).
const chatApiEnabled = computed(() => String(config.public.chatApiEnabled ?? 'true') !== 'false')

// rawTextOf / displayTextOf / needsHuman / WHATSAPP_ICON / buildWhatsAppLink are
// auto-imported from app/utils/chat.ts

const lastUserQuestion = computed(() => {
  const userMessages = messages.value.filter((message) => message.role === 'user')
  const last = userMessages[userMessages.length - 1]
  return last ? rawTextOf(last) : ''
})

// wa.me link to the admin's WhatsApp, with the user's question prefilled
function whatsappLink(question = ''): string {
  return buildWhatsAppLink(whatsappNumber.value, ownerName.value, question)
}


function submit() {
  const text = input.value.trim()
  if (!text || isBusy.value || !chatApiEnabled.value) return
  sendMessage({ text })
  input.value = ''
}

function sendSuggestion(text: string) {
  if (isBusy.value || !chatApiEnabled.value) return
  sendMessage({ text })
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault()
    submit()
  }
}

async function scrollToBottom() {
  await nextTick()
  const el = messagesEl.value
  if (el) el.scrollTop = el.scrollHeight
}

watch(messages, scrollToBottom, { deep: true })

watch(isOpen, async (open) => {
  if (open) {
    await nextTick()
    scrollToBottom()
    inputEl.value?.focus()
  }
})
</script>

<template>
  <div class="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="translate-y-3 scale-95 opacity-0"
      enter-to-class="translate-y-0 scale-100 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="translate-y-0 scale-100 opacity-100"
      leave-to-class="translate-y-3 scale-95 opacity-0"
    >
      <section
        v-if="isOpen"
        class="flex h-[32rem] max-h-[calc(100vh-7rem)] w-[min(24rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        :aria-label="t.chat.title"
      >
        <!-- Header -->
        <header class="flex items-center justify-between bg-gradient-to-r from-emerald-500 to-indigo-500 px-4 py-3 text-white">
          <div class="flex items-center gap-2">
            <span class="grid h-8 w-8 place-items-center rounded-full bg-white/20 text-base">🤖</span>
            <div>
              <p class="text-sm font-semibold leading-tight">{{ t.chat.title }}</p>
              <p class="text-[11px] text-white/80">
                {{ isBusy ? t.chat.typing : chatApiEnabled ? t.chat.online : t.chat.waStatus }}
              </p>
            </div>
          </div>
          <button
            type="button"
            class="rounded-lg p-2 transition hover:bg-white/15"
            :aria-label="t.chat.closePanel"
            @click="isOpen = false"
          >
            <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        <!-- Messages -->
        <div ref="messagesEl" class="flex-1 space-y-3 overflow-y-auto bg-slate-50 px-4 py-4">
          <div v-if="messages.length === 0" class="space-y-3">
            <p class="text-sm text-slate-600">
              {{ chatApiEnabled ? t.chat.greeting : waPanelText }}
            </p>
            <div class="flex flex-col gap-2">
              <template v-if="chatApiEnabled">
                <button
                  v-for="s in suggestions"
                  :key="s"
                  type="button"
                  class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-sm text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50"
                  @click="sendSuggestion(s)"
                >
                  {{ s }}
                </button>
              </template>
              <template v-else>
                <a
                  v-for="s in suggestions"
                  :key="s"
                  :href="whatsappLink(s)"
                  target="_blank"
                  rel="noopener"
                  class="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-sm text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50"
                >
                  <span>{{ s }}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </template>
            </div>
            <a
              :href="whatsappLink()"
              target="_blank"
              rel="noopener"
              class="flex items-center gap-2 rounded-xl bg-[#25D366]/10 px-3 py-2 text-sm font-semibold text-[#128C4B] transition hover:bg-[#25D366]/20"
            >
              <svg viewBox="0 0 24 24" class="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
                <path :d="WHATSAPP_ICON" />
              </svg>
              {{ waHelpText }}
            </a>
          </div>

          <template v-for="message in messages" :key="message.id">
            <div :class="message.role === 'user' ? 'flex justify-end' : 'flex justify-start'">
              <div class="flex max-w-[85%] flex-col items-start gap-2">
                <div
                  :class="[
                    'max-w-full whitespace-pre-wrap rounded-2xl px-3.5 py-2 text-sm leading-relaxed',
                    message.role === 'user'
                      ? 'self-end rounded-br-md bg-gradient-to-br from-emerald-500 to-indigo-500 text-white'
                      : 'rounded-bl-md border border-slate-200 bg-white text-slate-800 shadow-sm'
                  ]"
                >
                  <template v-if="displayTextOf(message)">
                    {{ displayTextOf(message) }}
                  </template>
                  <span v-else-if="message.role === 'assistant'" class="flex items-center gap-1 py-1">
                    <span class="animate-bounce-dot h-1.5 w-1.5 rounded-full bg-slate-400" />
                    <span class="animate-bounce-dot h-1.5 w-1.5 rounded-full bg-slate-400 [animation-delay:150ms]" />
                    <span class="animate-bounce-dot h-1.5 w-1.5 rounded-full bg-slate-400 [animation-delay:300ms]" />
                  </span>
                </div>

                <!-- AI could not answer: hand the user over to the admin on WhatsApp -->
                <a
                  v-if="needsHuman(message)"
                  :href="whatsappLink(lastUserQuestion)"
                  target="_blank"
                  rel="noopener"
                  class="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-95"
                >
                  <svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0" fill="currentColor" aria-hidden="true">
                    <path :d="WHATSAPP_ICON" />
                  </svg>
                  {{ waCtaText }}
                </a>
              </div>
            </div>
          </template>

          <!-- Error -->
          <div v-if="error" class="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            <p class="font-semibold">{{ t.chat.errorTitle }}</p>
            <p class="mt-0.5 break-words">{{ errorText }}</p>
            <p class="mt-1 text-red-600/80">
              {{ t.chat.errorHint }} (<code class="rounded bg-red-100 px-1">npm run dev</code>).
            </p>
            <div class="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                class="rounded-lg bg-red-600 px-2.5 py-1 font-medium text-white transition hover:bg-red-700"
                @click="regenerate()"
              >
                {{ t.chat.retry }}
              </button>
              <a
                :href="whatsappLink(lastUserQuestion)"
                target="_blank"
                rel="noopener"
                class="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-2.5 py-1 font-semibold text-white transition hover:brightness-95"
              >
                <svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0" fill="currentColor" aria-hidden="true">
                  <path :d="WHATSAPP_ICON" />
                </svg>
                {{ waCtaText }}
              </a>
            </div>
          </div>
        </div>

        <!-- Input (AI mode only; on static hosting users chat on WhatsApp instead) -->
        <form v-if="chatApiEnabled" class="flex items-end gap-2 border-t border-slate-200 bg-white p-3" @submit.prevent="submit">
          <textarea
            ref="inputEl"
            v-model="input"
            rows="1"
            :placeholder="t.chat.placeholder"
            class="max-h-28 flex-1 resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100"
            @keydown="onKeydown"
          />
          <button
            v-if="isBusy"
            type="button"
            class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-900 text-white transition hover:bg-slate-700"
            :aria-label="t.chat.stop"
            @click="stop()"
          >
            <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor">
              <rect x="6" y="6" width="12" height="12" rx="2" />
            </svg>
          </button>
          <button
            v-else
            type="submit"
            :disabled="!input.trim()"
            class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-indigo-500 text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            :aria-label="t.chat.send"
          >
            <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
          </button>
        </form>
      </section>
    </Transition>

    <!-- Floating toggle button -->
    <button
      type="button"
      class="animate-gradient-x relative grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-emerald-500 via-teal-500 to-indigo-500 bg-[length:200%_200%] text-white shadow-lg shadow-emerald-500/40 transition duration-200 hover:scale-110 active:scale-95"
      :aria-label="isOpen ? t.chat.close : t.chat.open"
      @click="isOpen = !isOpen"
    >
      <span
        v-if="!isOpen"
        class="pointer-events-none absolute inset-0 -z-10 animate-ping rounded-full bg-emerald-400/50 [animation-duration:2.5s]"
        aria-hidden="true"
      />
      <svg v-if="!isOpen && !chatApiEnabled" viewBox="0 0 24 24" class="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path :d="WHATSAPP_ICON" />
      </svg>
      <svg v-else-if="!isOpen" viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
      </svg>
      <svg v-else viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
      <span v-if="!isOpen" class="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" />
    </button>
  </div>
</template>
