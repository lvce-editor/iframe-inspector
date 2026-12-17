import type { IframeInspectorState } from '../IframeInspectorState/IframeInspectorState.ts'
import * as FocusId from '../FocusId/FocusId.ts'
import * as SetFocus from '../SetFocus/SetFocus.ts'
import * as WhenExpression from '../WhenExpression/WhenExpression.ts'

export const handleFocus = async (newState: IframeInspectorState, inputName: string): Promise<IframeInspectorState> => {
  // Don't set focus if it's coming from the input
  await SetFocus.setFocus(WhenExpression.FocusIframeInspector)
  if (newState.isFocused && newState.focusId === FocusId.Input) {
    return newState
  }
  const updatedState: IframeInspectorState = {
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- handleFocus runs through wrapSerialCommand, so no other command updates this view's state while setFocus is pending
    ...newState,
    focusId: FocusId.Input,
    isFocused: true,
  }
  return updatedState
}
