import type { BaseOption, TreeOption, LookupAdapter, OptionId } from "./base"

type BaseProps<TId extends string | number, T extends BaseOption<TId> | TreeOption<TId>> = {
  placeholder?: string
  className?: string
  disabled?: boolean
  adapter: LookupAdapter<T, TId>
  pageSize?: number
  extra?: Record<string, unknown>
  extraKey?: string
  renderOption?: (option: T) => React.ReactNode
  contentWidth?: number | string
  showChips?: boolean
  showSelectedText?: boolean
  container?: HTMLElement | null
}

export type SingleProps<TId extends string | number> = {
  value?: TId | null
  onChange?: (v: TId | null) => void
  multiple?: false
}

export type MultiProps<TId extends string | number> = {
  value?: TId[] | null
  onChange?: (v: TId[] | null) => void
  multiple: true
}

export type LookupSelectProps<
  TId extends string | number,
  T extends BaseOption<TId> | TreeOption<TId>
> = BaseProps<TId, T> & (SingleProps<TId> | MultiProps<TId>)

export type LookupFacetProps<
  TId extends string | number,
  T extends BaseOption<TId> | TreeOption<TId>
> = BaseProps<TId, T> &
  MultiProps<TId> & {
    title?: string
  }
