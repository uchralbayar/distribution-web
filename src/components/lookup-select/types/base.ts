export type Id = string
export type BaseOption = { id: Id; name: string; code?: string }

export type GetPageArgs = {
  page: number
  pageSize: number
  searchTerm: string
  extra?: Record<string, unknown>
}

export type LookupPage<TOption extends BaseOption> = {
  items: TOption[]
  nextCursor: number | null
}

export type LookupAdapter<TOption extends BaseOption> = {
  getPage: (args: GetPageArgs) => Promise<LookupPage<TOption>>
  getById?: (id: Id) => Promise<TOption | null>
}
