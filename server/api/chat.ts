import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage
} from 'ai'
import { createOpenAICompatible } from '@ai-sdk/openai-compatible'

const SYSTEM_PROMPT = `You are a friendly assistant on the "SevaSetu" website (a digital services portal built with Nuxt 4, Vue 3, TypeScript, Tailwind CSS v4, @vueuse/motion and the Vercel AI SDK).
The site helps visitors discover government & digital services (Aadhaar, PAN, voter ID, income/caste/domicile certificates, government job forms, scholarships, ration card, bill payments, passport, driving licence), explore welfare schemes and request application assistance.
The website owner and admin is Ashutosh Tiwari. Phone numbers, addresses and emails shown on the site (other than the admin WhatsApp handoff) are placeholders; never invent contact details, fees, deadlines or eligibility rules.

Reply in the same language the user writes in (Hindi, Hinglish, or English). Keep answers short and helpful.

IMPORTANT — human handoff: If you are not sure about the answer, the question is outside this website's topics, or the user needs a human (application status, payments, complaints, personal details), do NOT guess. Briefly say you are not sure and that you will connect them to Ashutosh Tiwari (admin) on WhatsApp, and end your reply with the exact token [[WHATSAPP]] on its own line. The website shows a WhatsApp button to the user when you include that token.`

export default defineEventHandler(async (event) => {
  const body = await readBody<{ messages?: UIMessage[] }>(event)
  const messages = body?.messages

  if (!Array.isArray(messages) || messages.length === 0) {
    throw createError({ statusCode: 400, statusMessage: 'messages array is required' })
  }

  const config = useRuntimeConfig(event)
  const baseURL = String(config.aiBaseUrl || 'https://api.openai.com/v1')
  const apiKey = String(config.aiApiKey || '')
  const model = String(config.aiModel || 'gpt-4o-mini')
  const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1)/i.test(baseURL)

  if (!apiKey && !isLocal) {
    throw createError({
      statusCode: 500,
      statusMessage: 'AI is not configured: NUXT_AI_API_KEY is missing. Add it to .env and restart the server.'
    })
  }

  const providerName = 'sevsetuvue-chat'
  const provider = createOpenAICompatible({
    name: providerName,
    baseURL,
    apiKey: apiKey || 'not-needed'
  })

  // Gemini "thinking" models (3.x/4.x) default medium/high effort par 1-2 minute le lete hain.
  // reasoning_effort "low" se simple chatbot answers 1-3 second me aa jaate hain.
  // Override via NUXT_AI_REASONING_EFFORT (e.g. "minimal", "medium", "high", or "none" to disable).
  const configuredEffort = String(config.aiReasoningEffort || '').trim()
  const reasoningEffort = configuredEffort || (/gemini/i.test(model) ? 'low' : '')

  const result = streamText({
    model: provider.chatModel(model),
    system: SYSTEM_PROMPT,
    messages: await convertToModelMessages(messages),
    // Fail fast: provider ke error ko retry karke 60s tak latkao mat
    maxRetries: 0,
    ...(reasoningEffort ? { providerOptions: { [providerName]: { reasoningEffort } } } : {})
  })

  const stream = toUIMessageStream({
    stream: result.stream,
    originalMessages: messages,
    onError: (error) => {
      console.error('[api/chat]', error)
      const status = (error as { statusCode?: number }).statusCode
      // Short provider reason for debugging (status + message only, never the API key)
      const reason = (error instanceof Error ? error.message : String(error)).replace(/\s+/g, ' ').slice(0, 240)
      if (status === 401 || status === 403) {
        return `AI provider ne API key reject kar di (${status}). .env / Vercel mein NUXT_AI_API_KEY check karo.`
      }
      if (status === 400) {
        return `Provider ne request reject ki (400). API key ya setting galat ho sakti hai. Detail: ${reason}`
      }
      if (status === 404) {
        return `Model ya base URL galat lag raha hai (404). NUXT_AI_MODEL / NUXT_AI_BASE_URL check karo. Detail: ${reason}`
      }
      if (status === 429) {
        return 'Provider ki rate limit lag gayi hai (429). Thodi der baad try karo.'
      }
      return `Sorry, the AI response could not be generated. Please try again. (${status ?? 'no status'}: ${reason})`
    }
  })

  return createUIMessageStreamResponse({ stream })
})
