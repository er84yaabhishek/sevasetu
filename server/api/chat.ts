import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage
} from 'ai'
import { createOpenAICompatible } from '@ai-sdk/openai-compatible'

const SYSTEM_PROMPT = `You are a friendly assistant inside the "SevsetuVue" web app.
The app is built with Nuxt 4 (Vue 3 + TypeScript), Tailwind CSS v4, @vueuse/motion for animations, and the Vercel AI SDK for this chat.
Reply in the same language the user writes in (Hindi, Hinglish, or English). Keep answers short and helpful.`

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
      statusMessage: 'AI is not configured: set NUXT_AI_API_KEY in your .env file'
    })
  }

  const provider = createOpenAICompatible({
    name: 'sevsetuvue-chat',
    baseURL,
    apiKey: apiKey || 'not-needed'
  })

  const result = streamText({
    model: provider.chatModel(model),
    system: SYSTEM_PROMPT,
    messages: await convertToModelMessages(messages)
  })

  const stream = toUIMessageStream({
    stream: result.stream,
    originalMessages: messages,
    onError: (error) => {
      console.error('[api/chat]', error)
      return 'Sorry, the AI response could not be generated. Please try again.'
    }
  })

  return createUIMessageStreamResponse({ stream })
})
