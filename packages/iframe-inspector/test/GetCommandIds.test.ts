import { expect, test } from '@jest/globals'
import * as GetCommandIds from '../src/parts/GetCommandIds/GetCommandIds.ts'

test('getCommandIds', () => {
  expect(GetCommandIds.getCommandIds()).toStrictEqual([
    'handleArrowDown',
    'handleArrowUp',
    'handleBlur',
    'handleClick',
    'handleEnd',
    'handleFilterInput',
    'handleFocus',
    'handleHome',
    'handleResizerMouseDown',
    'handleResizerMouseMove',
    'handleResizerMouseUp',
    'handleSelectedContentClick',
    'selectIndex',
    'terminate',
  ])
})
