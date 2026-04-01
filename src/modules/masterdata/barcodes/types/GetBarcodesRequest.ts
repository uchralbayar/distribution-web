export type GetBarcodesRequest = {
  search_term?: string
  search_match?: string
  product_ids?: string[]
  include_deleted?: boolean
  page?: number
  page_size?: number
}
