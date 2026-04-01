export type GetOrdersRequest = {
  search_term?: string
  begin_date?: string
  end_date?: string
  types?: number[]
  movement_types?: number[]
  priorities?: number[]
  customer_ids?: string[]
  aimag_ids?: string[]
  soum_ids?: string[]
  bag_ids?: string[]
  region_ids?: string[]
  from_storage_ids?: string[]
  created_by_storage_ids?: string[]
  statuses?: number[]
  is_prepared_immediately?: boolean
  include_deleted?: boolean
  page: number
  page_size: number
}
