import type { IframeInspectorState } from '../IframeInspectorState/IframeInspectorState.ts'
import * as IframeInspectorViewStates from '../IframeInspectorViewStates/IframeInspectorViewStates.ts'

export const wrapCommand = IframeInspectorViewStates.wrapSerialCommand

export const wrapUidCommand = <Args extends readonly unknown[]>(fn: (uid: number, ...args: Args) => void): ReturnType<typeof wrapCommand> => {
  return wrapCommand((state: IframeInspectorState, ...args: Args) => {
    const { uid } = state
    fn(uid, ...args)
    return IframeInspectorViewStates.get(uid).newState
  })
}
