export type CreateEmployeeRequest = {
  code: string
  firstName: string
  lastName: string
  divisionId: string
  customerId: string | null
  phones: string[]
  types: number[]
}
