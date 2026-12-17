import type { Test } from '@lvce-editor/test-with-playwright'
type TestContext = ReadonlyTestContext<'Command' | 'expect' | 'Extension' | 'FileSystem' | 'Locator' | 'Main' | 'WebView'>

export const name = 'select-item-complex'

export const test: Test = async ({ Command, expect, Extension, FileSystem, Locator, Main, WebView }: TestContext) => {
  // arrange
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Main.closeAllEditors')
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Developer.openIframeInspector')
  await Extension.addWebExtension(new URL(`../fixtures/complex-webview`, import.meta.url).href)
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/test.xyz`, `a`)

  // act
  await Main.openUri(`${tmpDir}/test.xyz`)

  // assert
  const webView = await WebView.fromId('xyz')
  const body = webView.locator('body')
  await expect(body).toHaveText('124')

  // arrange
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Main.closeAllEditors')
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Developer.openIframeInspector')

  const messages = Locator('.TableRow')
  await expect(messages).toHaveCount(6)

  const thirdMessage = messages.nth(3)
  await expect(thirdMessage).toHaveText('{"jsonrpc":"2.0","id":1,"result":{"count":{"value":123}}}57')

  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('IframeInspector.selectIndex', 2)

  const content = Locator('.IframeInspectorSelectedContent')
  await expect(content).toHaveText(`jsonrpc: "2.0"id: 1▶result: {}`)
}
