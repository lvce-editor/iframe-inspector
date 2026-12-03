import type { IframeInspectorState } from '../IframeInspectorState/IframeInspectorState.ts'
import * as IframeInspectorStates from '../IframeInspectorViewStates/IframeInspectorViewStates.ts'

export const wrapCommand = IframeInspectorStates.wrapSerialCommand

export const wrapUidCommand = <Args extends readonly unknown[]>(fn: (uid: number, ...args: Args) => void): ReturnType<typeof wrapCommand> => {
  return wrapCommand((state: IframeInspectorState, ...args: Args) => {
    const { uid } = state
    fn(uid, ...args)
    return IframeInspectorStates.get(uid).newState
  })
}
