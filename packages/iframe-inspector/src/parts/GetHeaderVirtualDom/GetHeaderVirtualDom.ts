import type { VirtualDomNode } from '../VirtualDomNode/VirtualDomNode.ts'
import * as ClassNames from '../ClassNames/ClassNames.ts'
import * as UiStrings from '../UiStrings/UiStrings.ts'
import * as VirtualDomElements from '../VirtualDomElements/VirtualDomElements.ts'

const headerDom: readonly VirtualDomNode[] = [
  {
    childCount: 1,
    className: ClassNames.TableHead,
    type: VirtualDomElements.THead,
  },
  {
    childCount: 2,
    className: ClassNames.TableRow,
    type: VirtualDomElements.Tr,
  },
  {
    childCount: 1,
    className: ClassNames.TableCell,
    type: VirtualDomElements.Th,
  },
  { childCount: 0, text: UiStrings.Data, type: VirtualDomElements.Text },
  {
    childCount: 1,
    className: ClassNames.TableCell,
    type: VirtualDomElements.Th,
  },
  { childCount: 0, text: UiStrings.Length, type: VirtualDomElements.Text },
]

export const getHeaderVirtualDom = (): readonly VirtualDomNode[] => {
  return headerDom
}
