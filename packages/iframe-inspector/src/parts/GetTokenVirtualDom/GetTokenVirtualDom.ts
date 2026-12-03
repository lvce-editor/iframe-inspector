import type { Token } from '../Token/Token.ts'
import type { VirtualDomNode } from '../VirtualDomNode/VirtualDomNode.ts'
import * as TokenParentNodes from '../TokenParentNodes/TokenParentNodes.ts'
import * as VirtualDomElements from '../VirtualDomElements/VirtualDomElements.ts'

export const getTokenVirtualDom = (token: Token): readonly VirtualDomNode[] => {
  const { tokenText, tokenType } = token
  return [TokenParentNodes.tokenParentNodes[tokenType], { childCount: 0, text: tokenText, type: VirtualDomElements.Text }]
}
