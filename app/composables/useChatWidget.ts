// Shared open/close state for the floating AI chatbot widget
export function useChatWidget() {
  const isOpen = useState('chat-widget-open', () => false)
  return { isOpen }
}
