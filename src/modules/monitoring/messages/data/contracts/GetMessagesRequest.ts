export type GetMessagesRequest = {
  module: number
  begin_date?: string
  end_date?: string
  type?: string
  json_path?: string
  json_value?: string
  page: number
  page_size: number
}
