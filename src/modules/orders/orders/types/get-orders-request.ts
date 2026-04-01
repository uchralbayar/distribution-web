export type GetOrdersRequest = {
  search_term?: string
  begin_date?: string
  end_date?: string
  page: number
  page_size: number
  types?: number[]
  movement_types?: number[]
  priorities?: number[]
  customer_ids?: string[]
  aimag_ids?: string[]
  soum_ids?: string[]
  bag_ids?: string[]
  from_storage_ids?: string[]
  is_prepared_immediately?: boolean
  created_by_storage_ids?: string[]
  statuses?: number[]
  include_deleted?: boolean
}
