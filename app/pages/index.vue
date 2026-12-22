<script setup lang="ts">
import { services, serviceCategories, type Service } from '~/data/services'

// Site language: English / Hindi (cookie-persisted, see app/composables/useLocale.ts)
const { isHi, t, toggle } = useLocale()

useHead({
  htmlAttrs: { lang: () => (isHi.value ? 'hi' : 'en') },
  title: () => t.value.meta.title,
  meta: [
    { name: 'theme-color', content: '#123b72' },
    { name: 'description', content: () => t.value.meta.description }
  ]
})

// Owner / WhatsApp config (runtimeConfig.public in nuxt.config.ts)
const config = useRuntimeConfig()
const ownerName = String(config.public.ownerName || 'Ashutosh Tiwari')
const whatsappDigits = String(config.public.whatsappNumber || '916392576716').replace(/\D/g, '')
const whatsappHref = `https://wa.me/${whatsappDigits}`
// Shown in the navbar / header as a tap-to-call link, e.g. +91 63925 76716
const phoneDisplay = `+91 ${whatsappDigits.slice(2, 7)} ${whatsappDigits.slice(7)}`
const telHref = `tel:+${whatsappDigits}`

// Business location (runtimeConfig.public)
const locationName = String(config.public.locationName || 'Sawaijpur, Uttar Pradesh 209401')
const locationUrl = String(config.public.locationUrl || 'https://maps.app.goo.gl/ZdK6V4vhggz7mHj26')
const mapEmbedUrl = String(
  config.public.mapEmbedUrl ||
    'https://www.google.com/maps?q=Sawaijpur%2C%20Uttar%20Pradesh%20209401&z=13&output=embed'
)

// --- Content: visuals stay here, all text comes from app/i18n/translations.ts ---
const schemes = computed(() =>
  [
    { icon: '🌾', iconBg: 'bg-gradient-to-br from-emerald-400 to-teal-500', badgeClass: 'bg-emerald-50 text-emerald-700', url: 'https://pmkisan.gov.in/' },
    { icon: '🏠', iconBg: 'bg-gradient-to-br from-amber-400 to-orange-500', badgeClass: 'bg-orange-50 text-orange-700', url: 'https://pmay-urban.gov.in/' },
    { icon: '🎓', iconBg: 'bg-gradient-to-br from-violet-500 to-fuchsia-500', badgeClass: 'bg-violet-50 text-violet-700', url: 'https://scholarships.gov.in/' }
  ].map((visual, index) => {
    const text = t.value.schemes.items[index]!
    return {
      ...visual,
      badge: text.badge,
      title: text.title,
      description: text.desc
    }
  })
)

const updates = computed(() =>
  [
    { icon: '📢', iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-500', labelClass: 'text-emerald-600' },
    { icon: '📅', iconBg: 'bg-gradient-to-br from-sky-500 to-blue-600', labelClass: 'text-sky-600' },
    { icon: '💡', iconBg: 'bg-gradient-to-br from-fuchsia-500 to-pink-500', labelClass: 'text-fuchsia-600' }
  ].map((visual, index) => {
    const text = t.value.updates.items[index]!
    return {
      ...visual,
      label: text.label,
      title: text.title,
      description: text.desc
    }
  })
)

const steps = computed(() =>
  [
    { number: '01', icon: '🔍', iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white' },
    { number: '02', icon: '📝', iconBg: 'bg-gradient-to-br from-sky-500 to-blue-600 text-white' },
    { number: '03', icon: '🤝', iconBg: 'bg-gradient-to-br from-fuchsia-500 to-pink-500 text-white' }
  ].map((visual, index) => {
    const text = t.value.steps.items[index]!
    return {
      ...visual,
      title: text.title,
      description: text.desc
    }
  })
)

const highlights = computed(() =>
  [
    { icon: '🧾', bg: 'bg-gradient-to-br from-emerald-500 to-teal-500' },
    { icon: '🏛️', bg: 'bg-gradient-to-br from-sky-500 to-blue-600' },
    { icon: '📍', bg: 'bg-gradient-to-br from-fuchsia-500 to-pink-500' },
    { icon: '🔎', bg: 'bg-gradient-to-br from-indigo-500 to-violet-600' }
  ].map((visual, index) => {
    const text = t.value.highlights[index]!
    return {
      ...visual,
      title: text.title,
      subtitle: text.subtitle
    }
  })
)

// Gradient icon tile per service category (emerald/indigo theme)
const categoryGradients: Record<Service['category'], string> = {
  Identity: 'from-emerald-500 to-teal-500',
  Certificates: 'from-sky-500 to-blue-600',
  Government: 'from-indigo-500 to-violet-600',
  Other: 'from-fuchsia-500 to-pink-500'
}

function iconGradient(category: Service['category']) {
  return categoryGradients[category] || categoryGradients.Other
}

// --- Services: language-aware list, search + category filter ---
const activeCategory = ref<(typeof serviceCategories)[number]>('All')
const searchInput = ref('')
const activeSearch = ref('')

// Swap service text to Hindi when the site language is Hindi
const localizedServices = computed<Service[]>(() =>
  services.map((service) =>
    isHi.value
      ? { ...service, title: service.titleHi, description: service.descriptionHi, tag: service.tagHi }
      : service
  )
)

// Localized category label (keys match serviceCategories)
function categoryLabel(category: (typeof serviceCategories)[number]) {
  return t.value.services.categories[category]
}

const filteredServices = computed(() => {
  const term = activeSearch.value.toLowerCase().trim()
  return localizedServices.value.filter((service) => {
    const matchesCategory = activeCategory.value === 'All' || service.category === activeCategory.value
    // Search in both languages so an English or Hindi keyword finds the service
    const original = services.find((item) => item.id === service.id)
    const haystack = [
      service.title,
      service.description,
      service.tag,
      service.category,
      categoryLabel(service.category),
      original?.title,
      original?.description,
      original?.tag
    ]
      .join(' ')
      .toLowerCase()
    return matchesCategory && (!term || haystack.includes(term))
  })
})

async function applySearch(value: string) {
  activeSearch.value = value
  searchInput.value = value
  // jump down to the services list, same as the static version
  await nextTick()
  document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
}

// --- Service details modal (stores id so the open modal also switches language) ---
const selectedId = ref<number | null>(null)
const selectedService = computed(() => localizedServices.value.find((service) => service.id === selectedId.value) ?? null)

function openService(service: Service) {
  selectedId.value = service.id
}

function closeModal() {
  selectedId.value = null
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') closeModal()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))

// --- Track request (demo) ---
const trackingId = ref('')
const trackedId = ref('')
const trackMessage = computed(() => (trackedId.value ? t.value.track.demo(trackedId.value) : ''))

function submitTrack() {
  trackedId.value = trackingId.value.trim()
}

// --- Mobile menu + footer year ---
const mobileMenuOpen = ref(false)
const year = new Date().getFullYear()
</script>

<template>
  <div>
    <!-- Announcement strip -->
    <div class="bg-gradient-to-r from-emerald-500 to-indigo-500 text-sm text-white sm:text-base">
      <div class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2">
        <p>{{ t.topbar.welcome }}</p>
        <div class="flex items-center gap-4">
          <a href="#track" class="transition hover:text-emerald-100">{{ t.topbar.track }}</a>
          <a href="#contact" class="transition hover:text-emerald-100">{{ t.topbar.support }}</a>
        </div>
      </div>
    </div>

    <!-- Header -->
    <header class="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
      <nav class="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <a href="#" class="flex shrink-0 items-center gap-3">
          <span class="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-indigo-500 text-xl font-black text-white shadow-lg shadow-indigo-500/25">S</span>
          <span>
            <span class="block text-2xl font-extrabold tracking-tight text-slate-900">
              Seva<span class="text-gradient-brand">Setu</span>
            </span>
            <span class="block text-xs uppercase tracking-[.18em] text-slate-500">{{ t.nav.brandSub }}</span>
          </span>
        </a>
        <div class="hidden items-center gap-5 text-base font-semibold text-slate-600 xl:flex">
          <a class="transition hover:text-emerald-600" href="#">{{ t.nav.home }}</a>
          <a class="transition hover:text-emerald-600" href="#services">{{ t.nav.services }}</a>
          <a class="transition hover:text-emerald-600" href="#schemes">{{ t.nav.schemes }}</a>
          <a class="transition hover:text-emerald-600" href="#updates">{{ t.nav.updates }}</a>
          <a class="transition hover:text-emerald-600" href="#about">{{ t.nav.about }}</a>
          <a class="transition hover:text-emerald-600" href="#contact">{{ t.nav.contact }}</a>
        </div>
        <div class="flex items-center gap-2">
          <!-- Mobile number (tap to call) -->
          <a
            :href="telHref"
            :aria-label="`Call ${phoneDisplay}`"
            class="hidden items-center gap-1.5 rounded-xl border border-indigo-200 bg-white/80 px-3.5 py-2.5 text-sm font-bold text-indigo-700 shadow-sm backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50 active:scale-95 xl:inline-flex"
          >
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z" />
            </svg>
            <span class="whitespace-nowrap">{{ phoneDisplay }}</span>
          </a>
          <!-- Language toggle: English <-> हिंदी -->
          <button
            type="button"
            :aria-label="t.nav.langAria"
            :title="t.nav.langAria"
            class="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-white/80 px-3.5 py-2.5 text-sm font-bold text-emerald-700 shadow-sm backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50 active:scale-95"
            @click="toggle"
          >
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
            </svg>
            {{ t.nav.langButton }}
          </button>
          <a
            href="#services"
            class="hidden rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-500 px-5 py-3 text-base font-bold text-white shadow-lg shadow-indigo-500/25 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/30 active:scale-95 md:inline-flex"
          >
            {{ t.nav.explore }} <span class="ml-2">→</span>
          </a>
          <button
            class="rounded-xl border border-slate-200 bg-white/70 p-2 text-slate-700 backdrop-blur xl:hidden"
            :aria-label="t.nav.menu"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>
      <div v-if="mobileMenuOpen" class="border-t border-slate-100 bg-white px-4 py-3 xl:hidden">
        <div class="grid gap-3 text-base font-semibold text-slate-700">
          <a href="#" @click="mobileMenuOpen = false">{{ t.nav.home }}</a>
          <a href="#services" @click="mobileMenuOpen = false">{{ t.nav.services }}</a>
          <a href="#schemes" @click="mobileMenuOpen = false">{{ t.nav.schemes }}</a>
          <a href="#updates" @click="mobileMenuOpen = false">{{ t.nav.updates }}</a>
          <a href="#about" @click="mobileMenuOpen = false">{{ t.nav.about }}</a>
          <a href="#contact" @click="mobileMenuOpen = false">{{ t.nav.contact }}</a>
          <a
            :href="telHref"
            class="mt-1 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-500 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-500/20"
            @click="mobileMenuOpen = false"
          >
            ☎ {{ phoneDisplay }}
          </a>
        </div>
      </div>
    </header>

    <main>
      <!-- Hero -->
      <section class="relative overflow-hidden">
        <!-- Floating pastel blobs (same feel as the animated starter page) -->
        <div class="pointer-events-none absolute inset-0" aria-hidden="true">
          <div class="animate-float absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-300/40 blur-3xl" />
          <div class="animate-float-slow absolute -right-20 top-10 h-80 w-80 rounded-full bg-indigo-300/40 blur-3xl" />
          <div class="animate-float absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-sky-200/50 blur-3xl [animation-delay:2s]" />
          <div class="animate-float-slow absolute bottom-24 right-1/4 h-48 w-48 rounded-full bg-fuchsia-200/40 blur-3xl [animation-delay:1s]" />
        </div>

        <div class="relative mx-auto w-full max-w-6xl px-4 pb-8 pt-16 text-center sm:px-6 sm:pt-24">
          <span
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 500 } }"
            class="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/70 px-4 py-1.5 text-sm font-medium text-emerald-700 backdrop-blur"
          >
            <span class="relative flex h-1.5 w-1.5">
              <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span class="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            {{ t.hero.badge }}
          </span>

          <h1
            v-motion
            :initial="{ opacity: 0, y: 28 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 120 } }"
            class="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl"
          >
            {{ t.hero.title1 }}
            <span class="text-gradient-brand block">{{ t.hero.title2 }}</span>
          </h1>

          <p
            v-motion
            :initial="{ opacity: 0, y: 24 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 240 } }"
            class="mx-auto mt-6 max-w-xl text-lg text-slate-600 sm:text-xl"
          >
            {{ t.hero.subtitle }}
          </p>

          <div
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 360 } }"
            class="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#services"
              class="group relative overflow-hidden rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-500 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-500/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/30 active:scale-95"
            >
              <span class="relative z-10">{{ t.hero.browse }} <span class="ml-2 inline-block transition group-hover:translate-x-1">→</span></span>
              <span class="animate-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/30 blur-md" aria-hidden="true" />
            </a>
            <a
              href="#track"
              class="rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-base font-semibold text-slate-700 transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 active:scale-95"
            >
              {{ t.hero.track }}
            </a>
          </div>

          <div
            v-motion
            :initial="{ opacity: 0, y: 16 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 480 } }"
            class="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-base text-slate-600"
          >
            <span v-for="check in t.hero.checks" :key="check" class="flex items-center gap-2">
              <span class="font-bold text-emerald-500">✓</span> {{ check }}
            </span>
          </div>
        </div>

        <div
          v-motion
          :initial="{ opacity: 0, y: 26, scale: 0.97 }"
          :enter="{ opacity: 1, y: 0, scale: 1, transition: { duration: 600, delay: 420 } }"
          :hover="{ y: -4, transition: { duration: 200 } }"
          class="relative mx-auto w-full max-w-2xl px-4 pb-20 sm:px-6"
        >
          <div class="animate-float-slow absolute inset-x-8 -bottom-2 -top-2 rounded-[2.5rem] bg-gradient-to-r from-emerald-300/40 via-sky-300/40 to-indigo-300/40 blur-2xl" aria-hidden="true" />
          <div class="relative rounded-2xl border border-slate-200 bg-white/80 p-5 text-slate-800 shadow-soft backdrop-blur sm:p-7">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-base font-semibold text-emerald-600">{{ t.search.label }}</p>
                  <h2 class="mt-1 text-3xl font-extrabold text-slate-900">{{ t.search.title }}</h2>
                </div>
                <span class="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-indigo-500 text-3xl text-white shadow-lg shadow-indigo-500/30">⌕</span>
              </div>
              <div
                class="mt-5 flex rounded-xl border border-slate-200 bg-slate-50 p-1.5 focus-within:border-emerald-400 focus-within:ring-4 focus-within:ring-emerald-100"
              >
                <input
                  v-model="searchInput"
                  class="min-w-0 flex-1 bg-transparent px-3 py-3 text-base outline-none placeholder:text-slate-400"
                  :placeholder="t.search.placeholder"
                  @keydown.enter.prevent="applySearch(searchInput)"
                />
                <button
                  type="button"
                  class="rounded-lg bg-gradient-to-r from-emerald-500 to-indigo-500 px-6 py-3 text-base font-bold text-white shadow-md shadow-indigo-500/20 transition hover:opacity-90 active:scale-95"
                  @click="applySearch(searchInput)"
                >
                  {{ t.search.button }}
                </button>
              </div>
              <p class="mt-6 text-sm font-bold uppercase tracking-wider text-slate-400">{{ t.search.popular }}</p>
              <div class="mt-3 flex flex-wrap gap-2">
                <button
                  v-for="chip in t.search.chips"
                  :key="chip.q"
                  type="button"
                  class="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 transition hover:-translate-y-0.5 hover:bg-emerald-100 hover:shadow-sm"
                  @click="applySearch(chip.q)"
                >
                  {{ chip.label }}
                </button>
              </div>
              <div class="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5 text-center">
                <div v-for="stat in t.search.stats" :key="stat.label">
                  <p class="text-gradient-brand text-3xl font-black">{{ stat.value }}</p>
                  <p class="mt-1 text-sm text-slate-500">{{ stat.label }}</p>
                </div>
              </div>
              <p class="mt-3 text-xs text-slate-400">{{ t.search.note }}</p>
          </div>
        </div>
      </section>

      <!-- Trust / highlights (4 animated feature cards, same look as the starter page) -->
      <section class="relative z-10 mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="(item, index) in highlights"
            :key="item.title"
            v-motion
            :initial="{ opacity: 0, y: 28 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 500, delay: 500 + index * 100 } }"
            :hover="{ y: -6, transition: { duration: 200 } }"
            class="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur"
          >
            <div :class="['mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br text-2xl text-white shadow-md', item.bg]">
              {{ item.icon }}
            </div>
            <h2 class="text-lg font-bold text-slate-900">{{ item.title }}</h2>
            <p class="mt-1 text-base leading-relaxed text-slate-600">{{ item.subtitle }}</p>
          </article>
        </div>
      </section>

      <!-- Services -->
      <section id="services" class="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6">
        <div class="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p class="text-sm font-bold uppercase tracking-[.18em] text-emerald-600">{{ t.services.eyebrow }}</p>
            <h2 class="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">{{ t.services.title }}</h2>
            <p class="mt-3 max-w-2xl text-base text-slate-600 sm:text-lg">
              {{ t.services.desc }}
            </p>
          </div>
          <a href="#all-services" class="text-base font-bold text-indigo-600 hover:text-indigo-800">
            {{ t.services.viewAll }} <span aria-hidden="true">→</span>
          </a>
        </div>

        <div class="mt-8 flex flex-wrap gap-2">
          <button
            v-for="category in serviceCategories"
            :key="category"
            type="button"
            :class="[
              'rounded-full px-5 py-2.5 text-sm font-semibold transition duration-200',
              activeCategory === category
                ? 'bg-gradient-to-r from-emerald-500 to-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                : 'border border-slate-200 bg-white/80 text-slate-600 backdrop-blur hover:-translate-y-0.5 hover:border-emerald-300 hover:text-emerald-700'
            ]"
            @click="activeCategory = category"
          >
            {{ categoryLabel(category) }}
          </button>
        </div>

        <div id="all-services" class="mt-8 grid scroll-mt-24 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="(service, index) in filteredServices"
            :key="service.id"
            class="service-card animate-fade-up group relative overflow-hidden rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur"
            :style="{ animationDelay: `${index * 50}ms` }"
          >
            <span
              class="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br from-emerald-300/40 to-indigo-300/40 blur-2xl transition duration-300 group-hover:scale-125"
              aria-hidden="true"
            />
            <div class="relative flex items-start justify-between">
              <span :class="['grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br text-3xl text-white shadow-md', iconGradient(service.category)]">{{ service.icon }}</span>
              <span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{{ service.tag }}</span>
            </div>
            <h3 class="relative mt-5 text-2xl font-bold text-slate-900">{{ service.title }}</h3>
            <p class="relative mt-2 min-h-[84px] text-base leading-7 text-slate-600">{{ service.description }}</p>
            <div class="relative mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span class="text-sm font-semibold text-slate-400">{{ categoryLabel(service.category) }}</span>
              <button
                type="button"
                class="inline-flex items-center gap-1 text-base font-bold text-indigo-600 transition-all group-hover:gap-2 hover:text-indigo-800"
                @click="openService(service)"
              >
                {{ t.services.details }} <span aria-hidden="true">→</span>
              </button>
            </div>
          </article>
        </div>

        <p v-if="filteredServices.length === 0" class="py-12 text-center text-base text-slate-500">
          {{ t.services.noResults }}
        </p>
      </section>

      <!-- Schemes -->
      <section id="schemes" class="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6">
        <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p class="text-sm font-bold uppercase tracking-[.18em] text-emerald-600">{{ t.schemes.eyebrow }}</p>
            <h2 class="mt-2 text-3xl font-extrabold text-slate-900 sm:text-5xl">{{ t.schemes.title }}</h2>
            <p class="mt-3 max-w-2xl text-base text-slate-600 sm:text-lg">
              {{ t.schemes.desc }}
            </p>
          </div>
          <a href="#updates" class="text-base font-bold text-indigo-600 hover:text-indigo-800">{{ t.schemes.seeUpdates }} →</a>
        </div>
        <div class="mt-9 grid gap-5 md:grid-cols-3">
          <article
            v-for="(scheme, index) in schemes"
            :key="scheme.title"
            v-motion
            :initial="{ opacity: 0, y: 28 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 500, delay: 150 + index * 100 } }"
            :hover="{ y: -6, transition: { duration: 200 } }"
            class="group rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur"
          >
            <div class="flex items-center justify-between">
              <span :class="['grid h-14 w-14 place-items-center rounded-2xl text-2xl text-white shadow-md transition duration-300 group-hover:rotate-3 group-hover:scale-110', scheme.iconBg]">{{ scheme.icon }}</span>
              <span :class="['rounded-full px-3 py-1 text-xs font-bold', scheme.badgeClass]">{{ scheme.badge }}</span>
            </div>
            <h3 class="mt-5 text-2xl font-bold text-slate-900">{{ scheme.title }}</h3>
            <p class="mt-2 text-base leading-7 text-slate-600">{{ scheme.description }}</p>
            <a
              class="mt-5 inline-flex items-center gap-1 text-base font-bold text-indigo-600 transition-all hover:gap-2 hover:text-indigo-800"
              :href="scheme.url"
              target="_blank"
              rel="noopener"
            >
              {{ t.schemes.official }} <span aria-hidden="true">↗</span>
            </a>
          </article>
        </div>
        <p class="mt-6 text-sm text-slate-500">
          {{ t.schemes.note }}
        </p>
      </section>

      <!-- Updates + track -->
      <section id="updates" class="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6">
        <div class="grid gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p class="text-sm font-bold uppercase tracking-[.18em] text-emerald-600">{{ t.updates.eyebrow }}</p>
            <h2 class="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">{{ t.updates.title }}</h2>
            <div
              v-motion
              :initial="{ opacity: 0, y: 24 }"
              :enter="{ opacity: 1, y: 0, transition: { duration: 500, delay: 150 } }"
              class="mt-7 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white/80 px-5 shadow-sm backdrop-blur"
            >
              <article
                v-for="update in updates"
                :key="update.title"
                class="flex gap-4 rounded-2xl py-5 transition duration-200 hover:translate-x-1"
              >
                <span :class="['grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-2xl text-white shadow-md', update.iconBg]">{{ update.icon }}</span>
                <div>
                  <span :class="['text-xs font-bold tracking-wide', update.labelClass]">{{ update.label }}</span>
                  <h3 class="mt-1 text-lg font-bold text-slate-900">{{ update.title }}</h3>
                  <p class="mt-1 text-base leading-7 text-slate-600">{{ update.description }}</p>
                </div>
              </article>
            </div>
          </div>

          <div
            id="track"
            v-motion
            :initial="{ opacity: 0, y: 28 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 500, delay: 250 } }"
            class="shadow-soft relative self-start scroll-mt-24 overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-indigo-600 p-7 text-white sm:p-9"
          >
            <div class="animate-float-slow pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/20 blur-3xl" aria-hidden="true" />
            <div class="animate-float pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-emerald-200/30 blur-3xl" aria-hidden="true" />
            <span class="relative grid h-12 w-12 place-items-center rounded-2xl bg-white/20 text-2xl backdrop-blur">🔎</span>
            <p class="relative mt-6 text-sm font-bold uppercase tracking-[.18em] text-emerald-50">{{ t.track.eyebrow }}</p>
            <h2 class="relative mt-2 text-3xl font-extrabold sm:text-4xl">{{ t.track.title }}</h2>
            <p class="relative mt-3 text-base leading-7 text-emerald-50">
              {{ t.track.desc }}
            </p>
            <form class="relative mt-7" @submit.prevent="submitTrack">
              <label for="trackingId" class="mb-2 block text-base font-semibold text-white">
                {{ t.track.label }}
              </label>
              <input
                id="trackingId"
                v-model="trackingId"
                required
                class="w-full rounded-xl border border-white/30 bg-white px-4 py-3.5 text-base text-slate-900 outline-none placeholder:text-slate-400 focus:ring-4 focus:ring-white/30"
                :placeholder="t.track.placeholder"
              />
              <button
                type="submit"
                class="mt-3 w-full rounded-xl bg-white px-5 py-3.5 text-base font-extrabold text-indigo-700 shadow-lg shadow-black/10 transition duration-200 hover:-translate-y-0.5 hover:bg-indigo-50 active:scale-95"
              >
                {{ t.track.button }}
              </button>
            </form>
            <p v-if="trackMessage" class="relative mt-4 rounded-xl bg-white/15 p-3 text-sm text-white backdrop-blur">{{ trackMessage }}</p>
            <p class="relative mt-5 text-sm text-emerald-50/80">{{ t.track.note }}</p>
          </div>
        </div>
      </section>

      <!-- How it works -->
      <section id="about" class="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6">
        <div class="mx-auto max-w-2xl text-center">
          <p class="text-sm font-bold uppercase tracking-[.18em] text-emerald-600">{{ t.steps.eyebrow }}</p>
          <h2 class="mt-2 text-3xl font-extrabold text-slate-900 sm:text-5xl">{{ t.steps.title }}</h2>
          <p class="mt-3 text-base text-slate-600 sm:text-lg">
            {{ t.steps.desc }}
          </p>
        </div>
        <div class="mt-12 grid gap-6 md:grid-cols-3">
          <div
            v-for="(step, index) in steps"
            :key="step.title"
            v-motion
            :initial="{ opacity: 0, y: 28 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 500, delay: 150 + index * 120 } }"
            :hover="{ y: -6, transition: { duration: 200 } }"
            class="rounded-2xl border border-slate-200 bg-white/80 p-6 text-center shadow-sm backdrop-blur"
          >
            <div :class="['mx-auto grid h-16 w-16 place-items-center rounded-2xl text-3xl shadow-lg', step.iconBg]">
              {{ step.icon }}
            </div>
            <p class="mt-4 text-xs font-bold uppercase tracking-widest text-emerald-600">{{ t.steps.step }} {{ step.number }}</p>
            <h3 class="mt-2 text-2xl font-bold text-slate-900">{{ step.title }}</h3>
            <p class="mt-2 text-base leading-7 text-slate-600">{{ step.description }}</p>
          </div>
        </div>
      </section>

      <!-- Location (Google Maps) -->
      <section id="location" class="mx-auto max-w-6xl scroll-mt-24 px-4 pb-4 sm:px-6">
        <div
          v-motion
          :initial="{ opacity: 0, y: 28 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 500, delay: 250 } }"
          class="grid gap-6 overflow-hidden rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur sm:p-6 lg:grid-cols-[.85fr_1.15fr] lg:items-center"
        >
          <div class="px-1 sm:px-2">
            <p class="text-sm font-bold uppercase tracking-[.18em] text-emerald-600">{{ t.location.eyebrow }}</p>
            <h2 class="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">{{ t.location.title }}</h2>
            <p class="mt-3 flex items-start gap-2 text-base leading-7 text-slate-600 sm:text-lg">
              <span aria-hidden="true">📍</span>
              <span>{{ locationName }}</span>
            </p>
            <a
              :href="locationUrl"
              target="_blank"
              rel="noopener"
              class="group relative mt-6 inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-500 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-500/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/30 active:scale-95"
            >
              <span class="relative z-10">{{ t.location.button }} <span class="ml-1 inline-block transition group-hover:translate-x-1">↗</span></span>
              <span class="animate-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/30 blur-md" aria-hidden="true" />
            </a>
          </div>
          <div class="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
            <iframe
              :src="mapEmbedUrl"
              :title="`${t.location.iframeTitle}: ${locationName}`"
              class="h-72 w-full sm:h-80"
              style="border: 0"
              loading="lazy"
              allowfullscreen
              referrerpolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div
          v-motion
          :initial="{ opacity: 0, y: 24 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 500, delay: 100 } }"
          class="animate-gradient-x relative flex flex-col gap-7 overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 bg-[length:200%_200%] px-7 py-10 text-white shadow-2xl shadow-indigo-500/25 sm:px-12 sm:py-12 md:flex-row md:items-center md:justify-between"
        >
          <div class="animate-float pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full bg-white/20 blur-3xl" aria-hidden="true" />
          <div class="animate-float-slow pointer-events-none absolute -bottom-20 left-1/3 h-52 w-52 rounded-full bg-emerald-200/30 blur-3xl" aria-hidden="true" />
          <div class="relative">
            <h2 class="text-3xl font-extrabold sm:text-4xl">{{ t.ctaBlock.title }}</h2>
            <p class="mt-2 max-w-xl text-base text-emerald-50 sm:text-lg">
              {{ t.ctaBlock.desc }}
            </p>
          </div>
          <a
            href="#contact"
            class="relative inline-flex shrink-0 justify-center rounded-xl bg-white px-6 py-3.5 text-base font-extrabold text-indigo-700 shadow-lg shadow-black/10 transition duration-200 hover:-translate-y-0.5 hover:bg-indigo-50 active:scale-95"
          >
            {{ t.ctaBlock.button }} →
          </a>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer id="contact" class="relative overflow-hidden border-t border-slate-200 bg-white/70 backdrop-blur">
      <div class="h-1 w-full bg-gradient-to-r from-emerald-400 via-indigo-400 to-fuchsia-400" aria-hidden="true" />
      <div class="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl" aria-hidden="true" />
      <div class="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl" aria-hidden="true" />
      <div class="relative mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div class="lg:col-span-2">
            <div class="flex items-center gap-3">
              <span class="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-indigo-500 text-xl font-black text-white shadow-lg shadow-indigo-500/25">S</span>
              <span class="text-2xl font-extrabold tracking-tight text-slate-900">Seva<span class="text-gradient-brand">Setu</span></span>
            </div>
            <p class="mt-4 max-w-md text-base leading-7 text-slate-600">
              {{ t.footer.desc }}
            </p>
          </div>
          <div>
            <h3 class="text-lg font-bold text-slate-900">{{ t.footer.quickLinks }}</h3>
            <ul class="mt-4 space-y-3 text-base text-slate-600">
              <li><a class="transition hover:text-emerald-600" href="#services">{{ t.footer.links.services }}</a></li>
              <li><a class="transition hover:text-emerald-600" href="#schemes">{{ t.footer.links.schemes }}</a></li>
              <li><a class="transition hover:text-emerald-600" href="#updates">{{ t.footer.links.updates }}</a></li>
              <li><a class="transition hover:text-emerald-600" href="#track">{{ t.footer.links.track }}</a></li>
              <li><a class="transition hover:text-emerald-600" href="#location">{{ t.footer.links.location }}</a></li>
            </ul>
          </div>
          <div>
            <h3 class="text-lg font-bold text-slate-900">{{ t.footer.contact }}</h3>
            <ul class="mt-4 space-y-3 text-base text-slate-600">
              <li>👤 {{ t.footer.ownerLabel }}: {{ ownerName }}</li>
              <li>
                <a class="transition hover:text-emerald-600" :href="locationUrl" target="_blank" rel="noopener">
                  📍 {{ locationName }} ({{ t.footer.mapsSuffix }})
                </a>
              </li>
              <li>
                <a class="transition hover:text-emerald-600" :href="whatsappHref" target="_blank" rel="noopener">
                  ☎ {{ phoneDisplay }} (WhatsApp)
                </a>
              </li>
              <li>✉ support@example.com</li>
              <li>🕘 {{ t.footer.hours }}</li>
            </ul>
          </div>
        </div>
        <div class="mt-12 flex flex-col gap-4 border-t border-slate-200 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© {{ year }} SevaSetu. {{ t.footer.rights }}</p>
          <div class="flex flex-wrap gap-5">
            <a href="#" class="transition hover:text-slate-900">{{ t.footer.legal.privacy }}</a>
            <a href="#" class="transition hover:text-slate-900">{{ t.footer.legal.terms }}</a>
          </div>
        </div>
      </div>
    </footer>

    <!-- Service details modal -->
    <div
      v-if="selectedService"
      class="modal-backdrop fixed inset-0 z-[70] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      @click.self="closeModal"
    >
      <div class="animate-fade-up w-full max-w-lg rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-2xl shadow-indigo-500/20 backdrop-blur sm:p-8">
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="text-xs font-bold uppercase tracking-widest text-emerald-600">{{ t.modal.eyebrow }}</p>
            <h2 id="modalTitle" class="mt-2 text-3xl font-extrabold text-slate-900">{{ selectedService.title }}</h2>
          </div>
          <button
            type="button"
            class="rounded-xl bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
            :aria-label="t.modal.close"
            @click="closeModal"
          >
            ✕
          </button>
        </div>
        <p class="mt-4 text-base leading-7 text-slate-600">{{ selectedService.description }}</p>
        <div class="mt-5 rounded-xl bg-amber-50 p-4 text-base text-amber-900">
          <strong>{{ t.modal.before }}</strong> {{ t.modal.beforeText }}
        </div>
        <div class="mt-6 flex flex-wrap gap-3">
          <a
            :href="selectedService.officialUrl"
            target="_blank"
            rel="noopener"
            class="rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-500 px-5 py-3 text-base font-bold text-white shadow-lg shadow-indigo-500/25 transition hover:opacity-90 active:scale-95"
          >
            {{ t.modal.visit }} ↗
          </a>
          <button
            type="button"
            class="rounded-xl border border-slate-200 px-5 py-3 text-base font-bold text-slate-700 hover:bg-slate-50"
            @click="closeModal"
          >
            {{ t.modal.close }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
