import { IAntData } from "@/types/ant-data-types"

export type UserListResponse = IAntData & {
  id: string
  name: string
  email: string
  avatarUrl: string
  employeeName?: string
  divisionName?: string
  isOTP: boolean
  roles: string[]
  isDeleted: boolean
}
