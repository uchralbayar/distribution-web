export type BaseOption<TId extends string | number = string> = {
  id: TId
  label: string
}

export type TreeOption<TId extends string | number = string> = BaseOption<TId> & {
  children?: TreeOption<TId>[]
}

export type SearchMatch = "equals" | "contains" | "startsWith" | "endsWith"

export type GetPageArgs<TId extends string | number = string> = {
  searchTerm?: string
  searchBy?: string
  searchMatch?: string
  cursor?: string | null
  pageSize?: number
  parentId?: TId | null
  extra?: Record<string, unknown>
}

export type PageResult<TOption> = {
  items: TOption[]
  nextCursor?: string | null
  totalCount?: number | null
}

export type OptionId<TOption> = TOption extends { id: infer TId }
  ? TId extends string | number
    ? TId
    : never
  : never

export type LookupAdapter<
  TOption extends BaseOption<any> | TreeOption<any>,
  TId extends string | number = OptionId<TOption>
> = {
  key: string
  title?: string
  treable?: boolean
  getPage: (args: GetPageArgs<TId>) => Promise<PageResult<TOption>>
  getByIds?: (ids: TId[], extra?: Record<string, unknown>) => Promise<TOption[]>
  hasChildren?: (node: TOption) => boolean
  getChildrenCount?: (node: TOption) => number
  renderOption?: (option: TOption) => React.ReactNode
  searchByOptions?: { value: string; label: string }[]
  contentWidth?: number | string
  initialSkeletonRowCount?: number
  defaultSearchMatch?: SearchMatch
  showChildrenCount?: boolean
}
