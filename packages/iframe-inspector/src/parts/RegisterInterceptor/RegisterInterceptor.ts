import * as HandleMessage from '../HandleMessage/HandleMessage.ts'
import * as Interceptor from '../Interceptor/Interceptor.ts'

export const registerInterceptor = async (): Promise<void> => {
  await Interceptor.register(HandleMessage.handleMessage)
}
