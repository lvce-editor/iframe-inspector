import type { Test } from '@lvce-editor/test-with-playwright'

type ReadonlyValue<T> = T extends (...args: readonly never[]) => unknown
  ? T
  : T extends object
    ? { readonly [Key in keyof T]: ReadonlyValue<T[Key]> }
    : T

declare global {
  type ReadonlyTestContext<Keys extends keyof Parameters<Test>[0]> = ReadonlyValue<Pick<Parameters<Test>[0], Keys>>
}
