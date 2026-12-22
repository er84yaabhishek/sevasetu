<script setup lang="ts">
import { services, serviceCategories, type Service } from '~/data/services'

useHead({
  title: 'SevaSetu — Digital Services Portal',
  meta: [{ name: 'theme-color', content: '#123b72' }]
})

// Owner / WhatsApp config (runtimeConfig.public in nuxt.config.ts)
const config = useRuntimeConfig()
const ownerName = String(config.public.ownerName || 'Ashutosh Tiware')
const whatsappHref = `https://wa.me/${String(config.public.whatsappNumber || '916392576716').replace(/\D/g, '')}`

// --- Static content (sections below) ---
const schemes = [
  {
    icon: '🌾',
    iconBg: 'bg-emerald-50',
    badge: 'Agriculture',
    badgeClass: 'bg-emerald-50 text-emerald-700',
    title: 'PM-KISAN',
    description: 'Information about farmer support benefits, eligibility and official status services.',
    url: 'https://pmkisan.gov.in/',
    delay: 0
  },
  {
    icon: '🏠',
    iconBg: 'bg-orange-50',
    badge: 'Housing',
    badgeClass: 'bg-orange-50 text-orange-700',
    title: 'PMAY',
    description: 'Explore official housing scheme information and application resources.',
    url: 'https://pmay-urban.gov.in/',
    delay: 120
  },
  {
    icon: '🎓',
    iconBg: 'bg-violet-50',
    badge: 'Education',
    badgeClass: 'bg-violet-50 text-violet-700',
    title: 'National Scholarship Portal',
    description: 'Find scholarship notices, application guidance and official student resources.',
    url: 'https://scholarships.gov.in/',
    delay: 240
  }
]

const updates = [
  {
    icon: '📢',
    iconBg: 'bg-blue-50',
    label: 'ANNOUNCEMENT',
    labelClass: 'text-blue-700',
    title: 'New application and service notices',
    description: 'Add verified announcements and their official source links from your admin panel.'
  },
  {
    icon: '📅',
    iconBg: 'bg-amber-50',
    label: 'IMPORTANT DATES',
    labelClass: 'text-amber-700',
    title: 'Upcoming form deadlines',
    description: 'Publish closing dates only after confirming them on the relevant official portal.'
  },
  {
    icon: '💡',
    iconBg: 'bg-emerald-50',
    label: 'HELPFUL GUIDE',
    labelClass: 'text-emerald-700',
    title: 'Documents to keep ready',
    description: 'Show a service-wise document checklist and explain how customer data is handled.'
  }
]

const steps = [
  {
    number: '01',
    icon: '🔍',
    iconBg: 'bg-blue-50',
    title: 'Choose a Service',
    description: 'Find the service and read its requirements, fees and official process.'
  },
  {
    number: '02',
    icon: '📝',
    iconBg: 'bg-amber-50',
    title: 'Submit a Request',
    description: 'Share the minimum information needed through a secure request form.'
  },
  {
    number: '03',
    icon: '🤝',
    iconBg: 'bg-emerald-50',
    title: 'Get Assistance',
    description: 'Our team contacts you with next steps and a reference number.'
  }
]

// --- Services: search + category filter ---
const activeCategory = ref<(typeof serviceCategories)[number]>('All')
const searchInput = ref('')
const activeSearch = ref('')

const filteredServices = computed(() => {
  const term = activeSearch.value.toLowerCase().trim()
  return services.filter((service) => {
    const matchesCategory = activeCategory.value === 'All' || service.category === activeCategory.value
    const haystack = `${service.title} ${service.category} ${service.description} ${service.tag}`.toLowerCase()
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

// --- Service details modal ---
const selectedService = ref<Service | null>(null)

function openService(service: Service) {
  selectedService.value = service
}

function closeModal() {
  selectedService.value = null
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') closeModal()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))

// --- Track request (demo) ---
const trackingId = ref('')
const trackMessage = ref('')

function submitTrack() {
  const value = trackingId.value.trim()
  trackMessage.value = `Demo mode: reference “${value}” was entered. Connect this form to your backend API to retrieve the real application status.`
}

// --- Mobile menu + footer year ---
const mobileMenuOpen = ref(false)
const year = new Date().getFullYear()
</script>

<template>
  <div>
    <!-- Announcement strip -->
    <div class="bg-navy text-xs text-white sm:text-sm">
      <div class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2">
        <p>Welcome to SevaSetu Digital Services Portal</p>
        <div class="flex items-center gap-4">
          <a href="#track" class="hover:text-amber-300">Track Application</a>
          <a href="#contact" class="hover:text-amber-300">Help &amp; Support</a>
        </div>
      </div>
    </div>

    <!-- Header -->
    <header class="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <nav class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <a href="#" class="flex shrink-0 items-center gap-3">
          <span class="grid h-11 w-11 place-items-center rounded-2xl bg-navy text-xl font-black text-white">S</span>
          <span>
            <span class="block text-xl font-extrabold tracking-tight text-ink">
              Seva<span class="text-blue-600">Setu</span>
            </span>
            <span class="block text-[10px] uppercase tracking-[.18em] text-slate-500">Digital Services</span>
          </span>
        </a>
        <button
          class="rounded-xl border border-slate-200 p-2 text-slate-700 md:hidden"
          aria-label="Open menu"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div class="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
          <a class="hover:text-blue-700" href="#">Home</a>
          <a class="hover:text-blue-700" href="#services">All Services</a>
          <a class="hover:text-blue-700" href="#schemes">Schemes</a>
          <a class="hover:text-blue-700" href="#updates">Latest Updates</a>
          <a class="hover:text-blue-700" href="#about">About Us</a>
          <a class="hover:text-blue-700" href="#contact">Contact</a>
        </div>
        <a
          href="#services"
          class="hidden rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400 md:inline-flex"
        >
          Explore Services <span class="ml-2">→</span>
        </a>
      </nav>
      <div v-if="mobileMenuOpen" class="border-t border-slate-100 bg-white px-4 py-3 md:hidden">
        <div class="grid gap-3 text-sm font-semibold text-slate-700">
          <a href="#" @click="mobileMenuOpen = false">Home</a>
          <a href="#services" @click="mobileMenuOpen = false">All Services</a>
          <a href="#schemes" @click="mobileMenuOpen = false">Schemes</a>
          <a href="#updates" @click="mobileMenuOpen = false">Latest Updates</a>
          <a href="#about" @click="mobileMenuOpen = false">About Us</a>
          <a href="#contact" @click="mobileMenuOpen = false">Contact</a>
        </div>
      </div>
    </header>

    <main>
      <!-- Hero -->
      <section class="hero-pattern relative overflow-hidden bg-gradient-to-br from-[#102f5e] via-[#174b88] to-[#1675b8] text-white">
        <div class="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:py-24 lg:grid-cols-[1.15fr_.85fr]">
          <div class="relative z-10">
            <span
              v-motion
              :initial="{ opacity: 0, y: 16 }"
              :enter="{ opacity: 1, y: 0, transition: { duration: 450 } }"
              class="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-blue-50"
            >
              <span class="h-2 w-2 rounded-full bg-emerald-400" /> Your one-stop digital assistance centre
            </span>
            <h1
              v-motion
              :initial="{ opacity: 0, y: 24 }"
              :enter="{ opacity: 1, y: 0, transition: { duration: 550, delay: 100 } }"
              class="mt-6 max-w-2xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Government &amp; Digital Services,
              <span class="text-amber-300">Made Simple.</span>
            </h1>
            <p
              v-motion
              :initial="{ opacity: 0, y: 20 }"
              :enter="{ opacity: 1, y: 0, transition: { duration: 550, delay: 200 } }"
              class="mt-6 max-w-xl text-base leading-8 text-blue-100 sm:text-lg"
            >
              Find useful services, explore public welfare schemes and get assistance with online applications — all in
              one place.
            </p>
            <div
              v-motion
              :initial="{ opacity: 0, y: 20 }"
              :enter="{ opacity: 1, y: 0, transition: { duration: 550, delay: 300 } }"
              class="mt-8 flex flex-wrap gap-3"
            >
              <a
                href="#services"
                class="rounded-xl bg-amber-400 px-6 py-3.5 font-bold text-slate-950 shadow-lg shadow-black/10 hover:bg-amber-300"
              >
                Browse Services <span class="ml-2">→</span>
              </a>
              <a
                href="#track"
                class="rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 font-bold text-white hover:bg-white/20"
              >
                Track Request
              </a>
            </div>
            <div class="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-blue-100">
              <span class="flex items-center gap-2"><span class="text-amber-300">✓</span> Easy service discovery</span>
              <span class="flex items-center gap-2"><span class="text-amber-300">✓</span> Clear information</span>
              <span class="flex items-center gap-2"><span class="text-amber-300">✓</span> Application assistance</span>
            </div>
          </div>

          <div
            v-motion
            :initial="{ opacity: 0, y: 26, scale: 0.97 }"
            :enter="{ opacity: 1, y: 0, scale: 1, transition: { duration: 600, delay: 250 } }"
            class="relative"
          >
            <div class="absolute -inset-5 rounded-[2rem] bg-white/10 blur-2xl" />
            <div class="relative rounded-[2rem] border border-white/20 bg-white p-5 text-slate-800 shadow-2xl sm:p-7">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm font-semibold text-blue-700">What are you looking for?</p>
                  <h2 class="mt-1 text-2xl font-extrabold text-ink">Search Services</h2>
                </div>
                <span class="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-2xl">⌕</span>
              </div>
              <div
                class="mt-5 flex rounded-xl border border-slate-200 bg-slate-50 p-1.5 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100"
              >
                <input
                  v-model="searchInput"
                  class="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-slate-400"
                  placeholder="Search Aadhaar, PAN, certificate..."
                  @keydown.enter.prevent="applySearch(searchInput)"
                />
                <button
                  type="button"
                  class="rounded-lg bg-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-800"
                  @click="applySearch(searchInput)"
                >
                  Search
                </button>
              </div>
              <p class="mt-5 text-xs font-bold uppercase tracking-wider text-slate-400">Popular searches</p>
              <div class="mt-3 flex flex-wrap gap-2">
                <button
                  v-for="term in ['Aadhaar', 'PAN', 'Income', 'Scholarship']"
                  :key="term"
                  type="button"
                  class="rounded-full bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-800 hover:bg-blue-100"
                  @click="applySearch(term)"
                >
                  {{ term === 'PAN' ? 'PAN Card' : term === 'Income' ? 'Income Certificate' : term === 'Scholarship' ? 'Scholarship' : term }}
                </button>
              </div>
              <div class="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5 text-center">
                <div>
                  <p class="text-2xl font-black text-ink">24/7</p>
                  <p class="mt-1 text-[11px] text-slate-500">Browse anytime</p>
                </div>
                <div>
                  <p class="text-2xl font-black text-ink">50+</p>
                  <p class="mt-1 text-[11px] text-slate-500">Service listings*</p>
                </div>
                <div>
                  <p class="text-2xl font-black text-ink">Easy</p>
                  <p class="mt-1 text-[11px] text-slate-500">To get started</p>
                </div>
              </div>
              <p class="mt-3 text-[10px] text-slate-400">*Illustrative template figures. Replace with verified live data.</p>
            </div>
          </div>
        </div>
        <div class="absolute -bottom-20 -right-20 h-72 w-72 rounded-full border-[35px] border-white/5" />
      </section>

      <!-- Trust / highlights -->
      <section class="relative z-10 mx-auto -mt-6 max-w-7xl px-4">
        <div class="shadow-soft grid grid-cols-2 gap-3 rounded-2xl bg-white p-4 sm:grid-cols-4 sm:p-6">
          <div class="flex items-center gap-3 p-2">
            <span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-xl">🧾</span>
            <div><p class="font-bold text-ink">Form Assistance</p><p class="text-xs text-slate-500">Application guidance</p></div>
          </div>
          <div class="flex items-center gap-3 p-2">
            <span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-50 text-xl">🏛️</span>
            <div><p class="font-bold text-ink">Scheme Updates</p><p class="text-xs text-slate-500">Public information</p></div>
          </div>
          <div class="flex items-center gap-3 p-2">
            <span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-50 text-xl">📍</span>
            <div><p class="font-bold text-ink">Local Support</p><p class="text-xs text-slate-500">Help when needed</p></div>
          </div>
          <div class="flex items-center gap-3 p-2">
            <span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-50 text-xl">🔎</span>
            <div><p class="font-bold text-ink">Status Tracking</p><p class="text-xs text-slate-500">Check your request</p></div>
          </div>
        </div>
      </section>

      <!-- Services -->
      <section id="services" class="mx-auto max-w-7xl scroll-mt-20 px-4 py-20">
        <div class="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p class="text-sm font-bold uppercase tracking-[.18em] text-blue-700">Explore our services</p>
            <h2 class="mt-2 text-3xl font-black tracking-tight text-ink sm:text-4xl">Popular Digital Services</h2>
            <p class="mt-3 max-w-2xl text-slate-500">
              Browse service information and request assistance from one convenient place.
            </p>
          </div>
          <a href="#all-services" class="font-bold text-blue-700 hover:text-blue-900">
            View all services <span aria-hidden="true">→</span>
          </a>
        </div>

        <div class="mt-8 flex flex-wrap gap-2">
          <button
            v-for="category in serviceCategories"
            :key="category"
            type="button"
            :class="[
              'rounded-full px-4 py-2 text-sm font-semibold transition',
              activeCategory === category
                ? 'bg-navy text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300'
            ]"
            @click="activeCategory = category"
          >
            {{ category === 'All' ? 'All Services' : category }}
          </button>
        </div>

        <div id="all-services" class="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="(service, index) in filteredServices"
            :key="service.id"
            class="service-card animate-fade-up rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
            :style="{ animationDelay: `${index * 40}ms` }"
          >
            <div class="flex items-start justify-between">
              <span class="grid h-14 w-14 place-items-center rounded-2xl bg-blue-50 text-3xl">{{ service.icon }}</span>
              <span class="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-600">{{ service.tag }}</span>
            </div>
            <h3 class="mt-5 text-xl font-extrabold text-ink">{{ service.title }}</h3>
            <p class="mt-2 min-h-[72px] text-sm leading-6 text-slate-500">{{ service.description }}</p>
            <div class="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span class="text-xs font-semibold text-slate-400">{{ service.category }}</span>
              <button
                type="button"
                class="font-bold text-blue-700 hover:text-blue-900"
                @click="openService(service)"
              >
                View details <span aria-hidden="true">→</span>
              </button>
            </div>
          </article>
        </div>

        <p v-if="filteredServices.length === 0" class="py-12 text-center text-slate-500">
          No services found. Try another search.
        </p>
      </section>

      <!-- Schemes -->
      <section id="schemes" class="scroll-mt-20 bg-[#eef5fc]">
        <div class="mx-auto max-w-7xl px-4 py-20">
          <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p class="text-sm font-bold uppercase tracking-[.18em] text-blue-700">Public welfare information</p>
              <h2 class="mt-2 text-3xl font-black text-ink sm:text-4xl">Government Schemes</h2>
              <p class="mt-3 text-slate-500">Discover scheme details, eligibility and official application sources.</p>
            </div>
            <a href="#updates" class="font-bold text-blue-700">See latest updates →</a>
          </div>
          <div class="mt-9 grid gap-5 md:grid-cols-3">
            <article
              v-for="scheme in schemes"
              :key="scheme.title"
              v-motion
              :initial="{ opacity: 0, y: 24 }"
              :visible-once="{ opacity: 1, y: 0, transition: { duration: 500, delay: scheme.delay } }"
              class="rounded-2xl bg-white p-6 shadow-sm"
            >
              <div class="flex items-center justify-between">
                <span :class="['grid h-12 w-12 place-items-center rounded-xl text-2xl', scheme.iconBg]">{{ scheme.icon }}</span>
                <span :class="['rounded-full px-3 py-1 text-xs font-bold', scheme.badgeClass]">{{ scheme.badge }}</span>
              </div>
              <h3 class="mt-5 text-xl font-extrabold text-ink">{{ scheme.title }}</h3>
              <p class="mt-2 text-sm leading-6 text-slate-500">{{ scheme.description }}</p>
              <a
                class="mt-5 inline-flex font-bold text-blue-700 hover:text-blue-900"
                :href="scheme.url"
                target="_blank"
                rel="noopener"
              >
                Official website ↗
              </a>
            </article>
          </div>
          <p class="mt-5 text-xs text-slate-500">
            Scheme availability, eligibility and deadlines can change. Always verify details on the official government
            portal.
          </p>
        </div>
      </section>

      <!-- Updates + track -->
      <section id="updates" class="mx-auto max-w-7xl scroll-mt-20 px-4 py-20">
        <div class="grid gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p class="text-sm font-bold uppercase tracking-[.18em] text-blue-700">Stay informed</p>
            <h2 class="mt-2 text-3xl font-black text-ink">Latest Updates</h2>
            <div class="mt-7 divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-white px-5 shadow-sm">
              <article v-for="update in updates" :key="update.title" class="flex gap-4 py-5">
                <span :class="['grid h-11 w-11 shrink-0 place-items-center rounded-xl text-xl', update.iconBg]">{{ update.icon }}</span>
                <div>
                  <span :class="['text-xs font-bold', update.labelClass]">{{ update.label }}</span>
                  <h3 class="mt-1 font-bold text-ink">{{ update.title }}</h3>
                  <p class="mt-1 text-sm text-slate-500">{{ update.description }}</p>
                </div>
              </article>
            </div>
          </div>

          <div id="track" class="shadow-soft scroll-mt-20 rounded-3xl bg-navy p-7 text-white sm:p-9">
            <span class="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-2xl">🔎</span>
            <p class="mt-6 text-sm font-bold uppercase tracking-[.18em] text-blue-200">Application support</p>
            <h2 class="mt-2 text-3xl font-black">Track Your Request</h2>
            <p class="mt-3 text-sm leading-6 text-blue-100">
              Enter the reference number shared by our service desk to check your request status.
            </p>
            <form class="mt-7" @submit.prevent="submitTrack">
              <label for="trackingId" class="mb-2 block text-sm font-semibold text-blue-50">
                Application / Reference Number
              </label>
              <input
                id="trackingId"
                v-model="trackingId"
                required
                class="w-full rounded-xl border border-white/20 bg-white px-4 py-3.5 text-slate-900 outline-none ring-0 placeholder:text-slate-400 focus:ring-4 focus:ring-blue-300/30"
                placeholder="e.g. SS-2026-00125"
              />
              <button type="submit" class="mt-3 w-full rounded-xl bg-amber-400 px-5 py-3.5 font-extrabold text-slate-950 hover:bg-amber-300">
                Check Status
              </button>
            </form>
            <p v-if="trackMessage" class="mt-4 rounded-xl bg-white/10 p-3 text-sm text-blue-50">{{ trackMessage }}</p>
            <p class="mt-5 text-xs text-blue-200">Demo only: connect this form to your application-status API.</p>
          </div>
        </div>
      </section>

      <!-- How it works -->
      <section id="about" class="scroll-mt-20 bg-white">
        <div class="mx-auto max-w-7xl px-4 py-20">
          <div class="mx-auto max-w-2xl text-center">
            <p class="text-sm font-bold uppercase tracking-[.18em] text-blue-700">Simple process</p>
            <h2 class="mt-2 text-3xl font-black text-ink sm:text-4xl">How It Works</h2>
            <p class="mt-3 text-slate-500">
              A clear process helps visitors understand what happens after they submit a request.
            </p>
          </div>
          <div class="mt-12 grid gap-8 md:grid-cols-3">
            <div
              v-for="(step, index) in steps"
              :key="step.title"
              v-motion
              :initial="{ opacity: 0, y: 24 }"
              :visible-once="{ opacity: 1, y: 0, transition: { duration: 500, delay: index * 120 } }"
              class="text-center"
            >
              <div :class="['mx-auto grid h-16 w-16 place-items-center rounded-2xl text-2xl', step.iconBg]">{{ step.icon }}</div>
              <p class="mt-4 text-xs font-black uppercase tracking-widest text-blue-700">Step {{ step.number }}</p>
              <h3 class="mt-2 text-xl font-extrabold text-ink">{{ step.title }}</h3>
              <p class="mt-2 text-sm leading-6 text-slate-500">{{ step.description }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="mx-auto max-w-7xl px-4 py-16">
        <div
          class="flex flex-col gap-7 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 to-sky-600 px-7 py-10 text-white sm:px-12 sm:py-12 md:flex-row md:items-center md:justify-between"
        >
          <div>
            <h2 class="text-2xl font-black sm:text-3xl">Need help finding the right service?</h2>
            <p class="mt-2 max-w-xl text-blue-100">
              Contact our support team for information about available services and the application process.
            </p>
          </div>
          <a
            href="#contact"
            class="inline-flex shrink-0 justify-center rounded-xl bg-white px-6 py-3.5 font-extrabold text-blue-800 hover:bg-blue-50"
          >
            Contact Support →
          </a>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer id="contact" class="bg-[#0c2344] text-blue-100">
      <div class="mx-auto max-w-7xl px-4 py-14">
        <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div class="lg:col-span-2">
            <div class="flex items-center gap-3">
              <span class="grid h-11 w-11 place-items-center rounded-2xl bg-white text-xl font-black text-navy">S</span>
              <span class="text-2xl font-black text-white">SevaSetu</span>
            </div>
            <p class="mt-4 max-w-md text-sm leading-7 text-blue-200">
              A digital service information and assistance portal. We help visitors discover services and understand the
              steps involved in applying through the appropriate official channels.
            </p>
          </div>
          <div>
            <h3 class="font-extrabold text-white">Quick Links</h3>
            <ul class="mt-4 space-y-3 text-sm">
              <li><a class="hover:text-amber-300" href="#services">All Services</a></li>
              <li><a class="hover:text-amber-300" href="#schemes">Government Schemes</a></li>
              <li><a class="hover:text-amber-300" href="#updates">Latest Updates</a></li>
              <li><a class="hover:text-amber-300" href="#track">Track Request</a></li>
            </ul>
          </div>
          <div>
            <h3 class="font-extrabold text-white">Contact Details</h3>
            <ul class="mt-4 space-y-3 text-sm">
              <li>👤 Owner &amp; Admin: {{ ownerName }}</li>
              <li>📍 Your business address</li>
              <li>
                <a class="hover:text-amber-300" :href="whatsappHref" target="_blank" rel="noopener">
                  ☎ +91 63925 76716 (WhatsApp)
                </a>
              </li>
              <li>✉ support@example.com</li>
              <li>🕘 Mon – Sat, 10:00 AM – 6:00 PM</li>
            </ul>
          </div>
        </div>
        <div class="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-blue-200 md:flex-row md:items-center md:justify-between">
          <p>© {{ year }} SevaSetu. All rights reserved.</p>
          <div class="flex flex-wrap gap-5">
            <a href="#" class="hover:text-white">Privacy Policy</a>
            <a href="#" class="hover:text-white">Terms &amp; Conditions</a>
            <a href="#" class="hover:text-white">Disclaimer</a>
          </div>
        </div>
        <p class="mt-5 max-w-5xl text-[11px] leading-5 text-blue-300/80">
          Disclaimer: This is an independent service-assistance website template and is not a government website. It is
          not affiliated with UIDAI or any government department. Government logos, emblems and official marks must not be
          used in a way that implies government ownership or endorsement. Aadhaar enrolment/update and other regulated
          services must only be performed through authorised channels. Never collect Aadhaar OTPs, biometrics, passwords
          or unnecessary identity documents through an ordinary website form.
        </p>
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
      <div class="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="text-xs font-bold uppercase tracking-widest text-blue-700">Service information</p>
            <h2 id="modalTitle" class="mt-2 text-2xl font-black text-ink">{{ selectedService.title }}</h2>
          </div>
          <button
            type="button"
            class="rounded-xl bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
            aria-label="Close"
            @click="closeModal"
          >
            ✕
          </button>
        </div>
        <p class="mt-4 text-sm leading-7 text-slate-600">{{ selectedService.description }}</p>
        <div class="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
          <strong>Before you proceed:</strong> Check eligibility, required documents, fees and the official portal.
          Availability and rules may change.
        </div>
        <div class="mt-6 flex flex-wrap gap-3">
          <a
            :href="selectedService.officialUrl"
            target="_blank"
            rel="noopener"
            class="rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-blue-800"
          >
            Visit official portal ↗
          </a>
          <button
            type="button"
            class="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
            @click="closeModal"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
