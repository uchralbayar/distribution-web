export type GetLookupTransportsRequest = {
  searchTerm?: string
  cursor?: string | null
  pageSize?: number
  extra?: Record<string, unknown>
}
