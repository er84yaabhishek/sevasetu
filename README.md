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

Agar AI ko answer nahi aata / user ko human chahiye, to system prompt model ko reply ke end mein `[[WHATSAPP]]` token lagwata hai. UI token hide karke **"Ashutosh Tiware (Admin) se WhatsApp par baat karo"** button dikhata hai jo `wa.me/916392576716` kholta hai (user ka sawal prefill ke saath). Error aane par bhi ye button dikhta hai.

- Handoff logic: `app/utils/chat.ts` (`needsHuman`, `displayTextOf`, `buildWhatsAppLink`)
- Naam/number badalne ke liye `.env` mein `NUXT_PUBLIC_OWNER_NAME` aur `NUXT_PUBLIC_WHATSAPP_NUMBER` (international format, `+` ke bina) set karo, ya `nuxt.config.ts` ke `runtimeConfig.public` mein default badlo.
