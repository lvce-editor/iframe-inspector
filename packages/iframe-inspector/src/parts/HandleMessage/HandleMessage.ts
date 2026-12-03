import type { IframeInspectorState } from '../IframeInspectorState/IframeInspectorState.ts'
import type { Message } from '../Message/Message.ts'
import * as IframeInspectorViewStates from '../IframeInspectorViewStates/IframeInspectorViewStates.ts'
import * as MessageState from '../MessageState/MessageState.ts'

// TODO remove event listener on dispose
export interface MessageEnvelope {
  readonly params: readonly (Message | string)[]
}

export const handleMessage = (data: MessageEnvelope): void => {
  const actual = data.params[0]
  const message = typeof actual === 'string' ? { jsonrpc: '2.0', method: actual, params: [] } : actual
  MessageState.addMessage(message)
  const keys = IframeInspectorViewStates.getKeys()
  for (const key of keys) {
    const { newState } = IframeInspectorViewStates.get(key)
    const updatedState: IframeInspectorState = {
      ...newState,
      messageVersion: newState.messageVersion + 1,
    }
    IframeInspectorViewStates.set(key, newState, updatedState)
  }
  // TODO if view is visible, rerender
}
