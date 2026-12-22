<script setup lang="ts">
useHead({ title: 'Home' })

const { isOpen } = useChatWidget()

const features = [
  {
    emoji: '⚡',
    title: 'Nuxt 4 + TypeScript',
    description: 'Vue 3, file-based routing, auto-imports aur server API routes — sab typed.',
    badge: 'from-emerald-500 to-teal-500'
  },
  {
    emoji: '🎨',
    title: 'Tailwind CSS v4',
    description: 'Naya Oxide engine, zero config aur utility-first styling.',
    badge: 'from-sky-500 to-blue-600'
  },
  {
    emoji: '✨',
    title: 'Motion Animations',
    description: '@vueuse/motion se smooth entrance, hover aur floating animations.',
    badge: 'from-fuchsia-500 to-pink-500'
  },
  {
    emoji: '🤖',
    title: 'AI Chatbot',
    description: 'Vercel AI SDK se streaming AI chat — kisi bhi OpenAI-compatible provider ke saath.',
    badge: 'from-indigo-500 to-violet-600'
  }
]
</script>

<template>
  <div class="relative overflow-hidden">
    <!-- Floating background blobs -->
    <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div class="animate-float absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-300/40 blur-3xl" />
      <div class="animate-float-slow absolute -right-20 top-10 h-80 w-80 rounded-full bg-indigo-300/40 blur-3xl" />
      <div class="animate-float absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-sky-200/50 blur-3xl [animation-delay:2s]" />
    </div>

    <!-- Hero -->
    <section class="mx-auto w-full max-w-6xl px-4 pb-16 pt-20 text-center sm:px-6 sm:pt-28">
      <div
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 500 } }"
        class="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/70 px-3 py-1 text-xs font-medium text-emerald-700 backdrop-blur"
      >
        <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        Nuxt 4 · Tailwind v4 · TypeScript · AI
      </div>

      <h1
        v-motion
        :initial="{ opacity: 0, y: 28 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 120 } }"
        class="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl"
      >
        Apna next app banao
        <span class="bg-gradient-to-r from-emerald-500 to-indigo-500 bg-clip-text text-transparent">
          AI ke saath
        </span>
      </h1>

      <p
        v-motion
        :initial="{ opacity: 0, y: 24 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 240 } }"
        class="mx-auto mt-5 max-w-xl text-base text-slate-600 sm:text-lg"
      >
        Simple Nuxt starter — TypeScript, Tailwind CSS, smooth animations aur ready-to-use streaming AI chatbot ke saath.
      </p>

      <div
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 360 } }"
        class="mt-8 flex flex-wrap items-center justify-center gap-3"
      >
        <button
          type="button"
          class="rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:opacity-90 active:scale-95"
          @click="isOpen = true"
        >
          🤖 Chatbot se baat karo
        </button>
        <a
          href="#features"
          class="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
        >
          Features dekho
        </a>
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="mx-auto w-full max-w-6xl scroll-mt-20 px-4 pb-24 sm:px-6">
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="(feature, index) in features"
          :key="feature.title"
          v-motion
          :initial="{ opacity: 0, y: 28 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 500, delay: 200 + index * 100 } }"
          :hover="{ y: -6, transition: { duration: 200 } }"
          class="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur"
        >
          <div
            :class="['mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br text-xl text-white', feature.badge]"
          >
            {{ feature.emoji }}
          </div>
          <h2 class="text-base font-bold text-slate-900">{{ feature.title }}</h2>
          <p class="mt-1.5 text-sm leading-relaxed text-slate-600">{{ feature.description }}</p>
        </article>
      </div>
    </section>
  </div>
</template>
