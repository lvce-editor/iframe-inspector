import type { Message } from '../Message/Message.ts'

interface State {
  messages: readonly Message[]
}

const state: State = {
  messages: [],
}

export const addMessage = (message: Message): void => {
  const { messages } = state
  state.messages = [...messages, message]
}

export const getMessages = (): readonly Message[] => {
  const { messages } = state
  return messages
}

export const reset = (): void => {
  state.messages = []
}
