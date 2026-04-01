export type UserSummaryResponse = {
  id: string
  name: string
  email: string
  avatarUrl: string
  employeeId: string | null
  employeeCode: string | null
  employeeName: string | null
  divisionId: string | null
  divisionCode: string | null
  divisionName: string | null
  otp: string | null
  roles: string[]
  createdBy: string
  createdOn: string
  modifiedBy: string | null
  modifiedOn: string | null
  isDeleted: boolean
  deletedBy: string | null
  deletedOn: string | null
}
