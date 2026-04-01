export type GetUsersRequest = {
  search_term?: string
  employee_ids?: string[]
  division_ids?: string[]
  include_deleted?: boolean
  page?: number
  page_size?: number
}
