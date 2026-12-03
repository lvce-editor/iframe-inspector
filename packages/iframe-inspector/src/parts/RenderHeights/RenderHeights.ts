import type { IframeInspectorState } from '../IframeInspectorState/IframeInspectorState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'

export const renderHeights = (oldState: IframeInspectorState, newState: IframeInspectorState): RenderCommand => {
  return ['Viewlet.setMessagesHeight', newState.messagesHeight]
}
