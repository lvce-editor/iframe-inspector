import { expect, test } from '@jest/globals'
import * as GetIndex from '../src/parts/GetIndex/GetIndex.ts'

test.each([
  { eventY: 100, expected: 2, filterHeight: 0, headerHeight: 50, itemHeight: 25, name: 'basic calculation', y: 0 },
  { eventY: 120, expected: 2, filterHeight: 0, headerHeight: 50, itemHeight: 25, name: 'with y offset', y: 20 },
  { eventY: 60, expected: 0, filterHeight: 0, headerHeight: 50, itemHeight: 25, name: 'first item', y: 0 },
  { eventY: 40, expected: -1, filterHeight: 0, headerHeight: 50, itemHeight: 25, name: 'negative index', y: 0 },
  { eventY: 87, expected: 1, filterHeight: 0, headerHeight: 50, itemHeight: 25, name: 'with fractional result', y: 0 },
  { eventY: 1050, expected: 18, filterHeight: 0, headerHeight: 100, itemHeight: 50, name: 'large values', y: 50 },
] as const)('getIndex - $name', ({ eventY, expected, filterHeight, headerHeight, itemHeight, y }) => {
  expect(GetIndex.getIndex(headerHeight, y, eventY, itemHeight, filterHeight)).toBe(expected)
})
