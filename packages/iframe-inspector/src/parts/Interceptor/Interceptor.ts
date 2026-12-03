import type { MessageEnvelope } from '../HandleMessage/HandleMessage.ts'
import * as RendererWorker from '../RendererWorker/RendererWorker.ts'

export const register = async (handleMessage: (data: MessageEnvelope) => void): Promise<void> => {
  const id = 1
  const { port1, port2 } = new MessageChannel()
  await RendererWorker.invokeAndTransfer('WebView.registerInterceptor', id, port1)
  // TODO create rpc with port2
  // TODO remove event listener on dispose
  const wrappedHandleMessage = (event: Readonly<Pick<MessageEvent<MessageEnvelope>, 'data'>>): void => {
    handleMessage(event.data)
  }
  port2.addEventListener('message', wrappedHandleMessage)
  port2.start()
}
