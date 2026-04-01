import { IAntData } from "@/types/ant-data-types"

export type CompanyResponse = IAntData & {
  id: string
  code: string
  name: string
  isDeleted: boolean
}
