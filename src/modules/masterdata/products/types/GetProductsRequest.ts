export type GetProductsRequest = {
  search_term?: string
  search_match?: string
  search_by?: string
  group_ids?: string[]
  category_ids?: string[]
  brand_ids?: string[]
  vendor_ids?: string[]
  barcodes?: string[]
  include_deleted?: boolean
  page?: number
  page_size?: number
}
