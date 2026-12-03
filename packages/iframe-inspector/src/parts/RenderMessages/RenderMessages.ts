import type { IframeInspectorState } from '../IframeInspectorState/IframeInspectorState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as CreateMessageViewModels from '../CreateMessageViewModels/CreateMessageViewModels.ts'
import * as CreateSelectedMessageViewModel from '../CreateSelectedMessageViewModel/CreateSelectedMessageViewModel.ts'
import * as FocusId from '../FocusId/FocusId.ts'
import * as GetFilteredMessages from '../GetFilteredMessages/GetFilteredMessages.ts'
import * as GetIframeInspectorVirtualDom from '../GetIframeInspectorVirtualDom/GetIframeInspectorVirtualDom.ts'
import * as MessageState from '../MessageState/MessageState.ts'

export const renderMessage = (oldState: IframeInspectorState, newState: IframeInspectorState): RenderCommand => {
  const messages = MessageState.getMessages()
  const filteredMessages = GetFilteredMessages.getFilteredMessages(messages, newState.filterText)
  const isListFocused = newState.focusId === FocusId.List
  const viewModels = CreateMessageViewModels.createMessageViewModels(
    filteredMessages,
    newState.selectedIndex,
    newState.maxMessageLength,
    newState.filterText,
    isListFocused,
  )
  const selectedModel = CreateSelectedMessageViewModel.createSelectedMessageViewModel(messages, newState.selectedIndex, newState.expandedPaths)
  const dom = GetIframeInspectorVirtualDom.getIframeInspectorVirtualDom(viewModels, selectedModel, newState.selectedIndex, newState.columnWidths)
  return ['Viewlet.setDom2', dom]
}
