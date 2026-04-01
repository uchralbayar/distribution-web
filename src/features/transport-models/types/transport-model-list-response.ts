import { IAntData } from "@/types/ant-data-types"

export type TransportModelListResponse = IAntData & {
  id: string
  name: string
  description: string
  isDeleted: boolean
}
