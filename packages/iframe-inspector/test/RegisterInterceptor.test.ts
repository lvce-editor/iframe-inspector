import { beforeEach, expect, jest, test } from '@jest/globals'
import * as RegisterInterceptor from '../src/parts/RegisterInterceptor/RegisterInterceptor.ts'
import * as ParentRpc from '../src/parts/RendererWorker/RendererWorker.ts'

const mockRpc = {
  invoke: jest.fn<(...args: readonly unknown[]) => Promise<undefined>>().mockResolvedValue(undefined),
  invokeAndTransfer: jest.fn<(...args: readonly unknown[]) => Promise<undefined>>().mockResolvedValue(undefined),
}

ParentRpc.set(mockRpc as unknown as Parameters<typeof ParentRpc.set>[0])

beforeEach(() => {
  jest.resetAllMocks()
})

test('registerInterceptor', async () => {
  await RegisterInterceptor.registerInterceptor()
  expect(mockRpc.invokeAndTransfer).toHaveBeenCalledTimes(1)
  expect(mockRpc.invokeAndTransfer).toHaveBeenCalledWith('WebView.registerInterceptor', 1, expect.any(MessagePort))
})
