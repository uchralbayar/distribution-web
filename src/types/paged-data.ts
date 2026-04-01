export type PagedData<T> = {
  items: T[]
  page: number
  pageSize: number
  totalCount: number
  hasNextPage: boolean
  hasPreviousPage: boolean
  resource1?: string
  onPageChanged: (value: number) => void
  onPageSizeChanged: (value: number) => void
}
