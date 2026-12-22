<script setup lang="ts">
const { isOpen } = useChatWidget()
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <header class="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur">
      <div class="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <NuxtLink to="/" class="flex items-center gap-2 font-bold text-slate-900">
          <span class="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-emerald-500 to-indigo-500 text-sm font-black text-white">
            S
          </span>
          SevsetuVue
        </NuxtLink>

        <nav class="flex items-center gap-1 text-sm font-medium">
          <a href="#features" class="rounded-lg px-3 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">
            Features
          </a>
          <button
            type="button"
            class="rounded-lg bg-slate-900 px-3 py-2 text-white transition hover:bg-slate-700"
            @click="isOpen = true"
          >
            AI Chat
          </button>
        </nav>
      </div>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <footer class="border-t border-slate-200 bg-white">
      <div class="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:px-6">
        <p>Built with Nuxt 4, Tailwind CSS v4, Motion &amp; Vercel AI SDK</p>
        <p>&copy; {{ new Date().getFullYear() }} SevsetuVue</p>
      </div>
    </footer>

    <ChatBot />
  </div>
</template>
