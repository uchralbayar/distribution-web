export type EmployeeListResponse = {
  id: string
  code: string
  firstName: string
  lastName: string
  phones: string[]
  divisionId: string
  divisionCode: string
  divisionName: string
  customerId?: string
  customerCode?: string
  customerName?: string
  types: {
    id: number
    name: string
    description: string
  }[]
  createdBy: string
  createdOn: string
  modifiedBy?: string
  modifiedOn?: string
  isDeleted: boolean
  deletedBy?: string
  deletedOn?: string
}
