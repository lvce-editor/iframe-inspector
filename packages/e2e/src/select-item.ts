import type { Test } from '@lvce-editor/test-with-playwright'
type TestContext = ReadonlyTestContext<'Command' | 'expect' | 'Extension' | 'FileSystem' | 'Locator' | 'Main' | 'WebView'>

export const name = 'select-item'

export const test: Test = async ({ Developer, expect, Extension, FileSystem, IframeInspector, Locator, Main, WebView }: TestContext) => {
  // arrange
  await Main.closeAllEditors()
  await Developer.openIframeInspector()
  await Extension.addWebExtension(new URL(`../fixtures/basic-webview`, import.meta.url).href)
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/test.xyz`, `a`)

  // act
  await Main.openUri(`${tmpDir}/test.xyz`)

  // assert
  const webView = await WebView.fromId('xyz')
  const body = webView.locator('body')
  await expect(body).toHaveText('124')

  // arrange
  await Main.closeAllEditors()
  await Developer.openIframeInspector()

  const messages = Locator('.TableRow')
  await expect(messages).toHaveCount(6)

  const firstMessage = messages.nth(1)
  await expect(firstMessage).toHaveText('{"jsonrpc":"2.0","method":"ready","params":[]}46')

  await IframeInspector.selectIndex(0)

  const content = Locator('.IframeInspectorSelectedContent')
  await expect(content).toHaveText(`jsonrpc: "2.0"method: "ready"▶params: []`)
}
