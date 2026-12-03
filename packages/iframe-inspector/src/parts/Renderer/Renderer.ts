import type { IframeInspectorState } from '../IframeInspectorState/IframeInspectorState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'

export interface Renderer {
  (oldState: IframeInspectorState, newState: IframeInspectorState): RenderCommand
}
