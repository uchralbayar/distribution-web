export type GetGoodsIssuesRequest = {
  search_term?: string
  begin_date?: string
  end_date?: string
  from_storage_ids?: string[]
  goods_preparer_ids?: string[]
  vendor_ids?: string[]
  brand_ids?: string[]
  order_types?: number[]
  movement_types?: number[]
  order_created_by_storage_ids?: string[]
  aimag_ids?: string[]
  soum_ids?: string[]
  bag_ids?: string[]
  is_prepared_immediately?: boolean
  statuses?: number[]
  page?: number
  page_size?: number
}
