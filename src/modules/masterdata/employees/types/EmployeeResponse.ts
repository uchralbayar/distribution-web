export type EmployeeResponse = {
  id: string
  code: string
  firstName: string
  lastName: string
  phones: string[]
  divisionId: string
  divisionCode: string
  divisionName: string
  customerId: string | null
  customerCode: string | null
  customerName: string | null
  types: {
    id: number
    name: string
    description: string
  }[]
  createdBy: string
  createdOn: string
  modifiedBy: string | null
  modifiedOn: string | null
}
