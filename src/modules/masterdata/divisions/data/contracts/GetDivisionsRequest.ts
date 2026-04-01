export type GetDivisionsRequest = {
  search_term?: string
  company_ids?: string[]
  include_deleted?: boolean
  page: number
  page_size: number
}
