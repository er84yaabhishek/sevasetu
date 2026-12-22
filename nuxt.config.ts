import tailwindcss from '@tailwindcss/vite'

// Sub-path for static hosting such as GitHub Pages (e.g. "/sevasetu/"), "/" for Vercel/local.
// (env read via globalThis so nuxt.config typechecks without @types/node)
const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {}
const rawBase = (env.NUXT_APP_BASE_URL || '/').trim()
// "/" stays "/" — "/sevasetu" or "/sevasetu/" becomes "/sevasetu/"
const baseURL = rawBase === '/' || rawBase === '' ? '/' : `/${rawBase.replace(/^\/+|\/+$/g, '')}/`

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@vueuse/motion/nuxt'],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()]
  },

  // Server-only config. Override via .env (NUXT_AI_API_KEY, NUXT_AI_BASE_URL, NUXT_AI_MODEL)
  runtimeConfig: {
    aiApiKey: '',
    aiBaseUrl: 'https://api.openai.com/v1',
    aiModel: 'gpt-4o-mini',
    // "low" / "minimal" / "medium" / "high" — empty = auto ("low" for Gemini models so replies stay fast)
    aiReasoningEffort: '',

    // Public config. Override via NUXT_PUBLIC_* env variables
    public: {
      // Website owner & admin — chatbot hands users over to this person on WhatsApp
      ownerName: 'Ashutosh Tiwari',
      // Superadmin WhatsApp number in international format without "+" (91 = India)
      whatsappNumber: '916392576716',

      // Business location (Google Maps)
      locationName: 'Sawaijpur, Uttar Pradesh 209401',
      locationUrl: 'https://maps.app.goo.gl/ZdK6V4vhggz7mHj26',
      // Embeddable map (no API key needed)
      mapEmbedUrl: 'https://www.google.com/maps?q=Sawaijpur%2C%20Uttar%20Pradesh%20209401&z=13&output=embed',

      // AI chat needs the server route /api/chat (Vercel/Netlify). On static hosting
      // (GitHub Pages) set NUXT_PUBLIC_CHAT_API_ENABLED=false — the chat widget then
      // works as a WhatsApp-only assistant instead of calling the missing API.
      chatApiEnabled: 'true'
    }
  },

  app: {
    baseURL,
    head: {
      titleTemplate: '%s',
      title: 'SevaSetu — Digital Services Portal',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#123b72' },
        {
          name: 'description',
          content:
            'SevaSetu — find government and digital services, explore welfare schemes and get application assistance in one place.'
        }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: `${baseURL}favicon.svg` }]
    }
  }
})
