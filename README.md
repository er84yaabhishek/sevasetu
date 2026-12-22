# SevsetuVue — Nuxt 4 Starter

Simple Nuxt 4 starter with TypeScript, Tailwind CSS v4, animations and a streaming AI chatbot.

## Stack

- **Nuxt 4** + Vue 3 + TypeScript
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **@vueuse/motion** for animations (`v-motion` directive + CSS keyframes)
- **Vercel AI SDK** (`ai`, `@ai-sdk/vue`, `@ai-sdk/openai-compatible`) for the chatbot

## Setup

```bash
npm install
```

AI chatbot ke liye `.env` banao (`.env.example` copy karo) aur apni key daalo:

```bash
cp .env.example .env
```

```env
NUXT_AI_API_KEY=your_api_key_here
NUXT_AI_BASE_URL=https://api.openai.com/v1
NUXT_AI_MODEL=gpt-4o-mini
```

Koi bhi OpenAI-compatible provider chalega — OpenAI, OpenRouter, Groq, Together, ya local Ollama (`NUXT_AI_BASE_URL=http://localhost:11434/v1`, koi key nahi chahiye).

## Run

```bash
npm run dev        # http://localhost:3000
npm run build      # production build
npm run preview    # preview production build
```

## Language (Hindi / English)

- Website **by default Hindi** mein khulti hai. Navbar ke language button ("English") se poora page — greeting strip, hero, search, services, schemes, updates, track form, location, footer, modal aur AI chatbot — English mein switch ho jata hai, aur wahi button wapas Hindi par le aata hai.
- Choice cookie `ss-locale` mein ek saal ke liye save rehti hai, isliye reload par bhi wahi bhaasha dikhti hai.
- Saare texts `app/i18n/translations.ts` (`en` aur `hi` dictionaries) mein hain; service names/descriptions `app/data/services.ts` ke `*Hi` fields mein. Naya text add karte waqt dono languages mein key add karein.

## Theme & animations

Theme: light `slate-50` background, floating pastel blobs, emerald → indigo gradients, frosted `white/80` cards, centered hero. Base font size `112.5%` (18px) hai taaki text bada aur readable lage.

`app/assets/css/main.css` mein Tailwind v4 theme ke andar custom animations aur helpers hain:

- Animations: `animate-float`, `animate-float-slow` (background blobs / cards), `animate-gradient-x` (animated gradient buttons & CTA), `animate-shine` (button shine), `animate-fade-up` (cards / modal), `animate-bounce-dot` (typing dots), `animate-ping` (hero badge, chat button halo)
- Helpers: `glass-card` (frosted card), `card-lift` / `service-card` (hover lift), `text-gradient-warm` (hero highlight), `text-gradient-brand` (stat numbers), `hero-pattern` (dotted hero background)
- Entrance animations `@vueuse/motion` ke `v-motion` `:enter` se hote hain (page load par staggered fade/slide-up, jaise starter page mein) aur `:hover` se cards uthte hain

## Deploy (bina apne server ke) — serverless

Ye template serverless hosting ke liye ready hai. `/api/chat` route automatically serverless function ban jata hai, isliye VPS ya apna server nahi chahiye.

1. GitHub par repo push karo (`.env` kabhi push mat karna — `.gitignore` mein already hai).
2. [Vercel](https://vercel.com) ya [Netlify](https://netlify.com) par repo import karo. Nuxt auto-detect ho jata hai, koi extra config nahi chahiye:
   - Build command: `npm run build`
   - Output: `.output` (auto)
3. Hosting dashboard ke **Environment Variables** mein ye add karo:
   - `NUXT_AI_API_KEY` = apni AI provider key
   - `NUXT_AI_BASE_URL` = e.g. `https://api.openai.com/v1` (ya OpenRouter/Groq/etc.)
   - `NUXT_AI_MODEL` = e.g. `gpt-4o-mini`
4. Deploy karo — site live ho jayegi aur chatbot bina kisi server ke chalega.

> **Note:** GitHub Pages sirf static files host karta hai, wahan `/api/chat` nahi chalega. Isliye chatbot ke liye Vercel/Netlify/Cloudflare Pages jaisi serverless hosting use karo.

### GitHub Pages (free static link)

`.github/workflows/deploy-pages.yml` har `master` push par `nuxt generate` chala kar site GitHub Pages par deploy karta hai:

- Link: `https://er84yaabhishek.github.io/sevasetu/`
- Pehli baar repo mein **Settings → Pages → Build and deployment → Source: GitHub Actions** select karna hoga (workflow khud bhi enable karne ki koshish karta hai).
- Build `NUXT_APP_BASE_URL=/sevasetu/` aur `NUXT_PUBLIC_CHAT_API_ENABLED=false` ke saath hota hai: Pages par server nahi hota, isliye chat widget wahan **WhatsApp-only assistant** ban jata hai (sawal chuno → WhatsApp khulta hai sawal prefill ke saath). AI wala chatbot Vercel/Netlify par hi chalega (wahan default `true` hai).
- Repo ka naam badle to workflow mein `NUXT_APP_BASE_URL` bhi badalna hoga.

## Structure

```
app/
  app.vue                    # root component
  assets/css/main.css        # Tailwind import + theme (navy/ink colors) + keyframes
  components/ChatBot.vue     # floating AI chat widget
  composables/useChatWidget.ts
  data/services.ts           # SevaSetu services list + categories (TypeScript)
  layouts/default.vue        # page wrapper + chat widget
  pages/index.vue            # SevaSetu Digital Services Portal page
server/
  api/chat.ts                # streaming chat endpoint (/api/chat)
public/
  favicon.svg
nuxt.config.ts               # modules, runtimeConfig, tailwind vite plugin
```

## Chatbot kaise kaam karta hai

1. `ChatBot.vue` mein `useChat()` (from `@ai-sdk/vue`) default transport se `POST /api/chat` par messages bhejta hai.
2. `server/api/chat.ts` `streamText()` + `createOpenAICompatible()` se model ko call karta hai aur UI message stream wapas karta hai.
3. API key sirf server par rehti hai (`runtimeConfig`), browser mein kabhi expose nahi hoti.

### WhatsApp handoff (admin)

Agar AI ko answer nahi aata / user ko human chahiye, to system prompt model ko reply ke end mein `[[WHATSAPP]]` token lagwata hai. UI token hide karke **"Ashutosh Tiwari (Admin) se WhatsApp par baat karo"** button dikhata hai jo `wa.me/916392576716` kholta hai (user ka sawal prefill ke saath). Error aane par bhi ye button dikhta hai.

- Handoff logic: `app/utils/chat.ts` (`needsHuman`, `displayTextOf`, `buildWhatsAppLink`)
- Naam/number badalne ke liye `.env` mein `NUXT_PUBLIC_OWNER_NAME` aur `NUXT_PUBLIC_WHATSAPP_NUMBER` (international format, `+` ke bina) set karo, ya `nuxt.config.ts` ke `runtimeConfig.public` mein default badlo.
