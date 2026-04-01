export type GetEmployeesRequest = {
  search_term?: string
  division_ids?: string[]
  include_deleted?: boolean
  page?: number
  page_size?: number
}
