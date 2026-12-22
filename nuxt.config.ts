import tailwindcss from '@tailwindcss/vite'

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

    // Public config. Override via NUXT_PUBLIC_WHATSAPP_NUMBER / NUXT_PUBLIC_OWNER_NAME
    public: {
      // Website owner & admin — chatbot hands users over to this person on WhatsApp
      ownerName: 'Ashutosh Tiware',
      // Superadmin WhatsApp number in international format without "+" (91 = India)
      whatsappNumber: '916392576716'
    }
  },

  app: {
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
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  }
})
