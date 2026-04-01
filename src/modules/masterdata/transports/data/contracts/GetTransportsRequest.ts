export type GetTransportsRequest = {
  search_term?: string
  driver_ids?: string[]
  model_ids?: string[]
  include_deleted?: boolean
  page?: number
  page_size?: number
}
