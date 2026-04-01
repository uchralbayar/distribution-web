export type CreateOrUpdateEmployeeRequest = {
  code: string
  firstName: string
  lastName: string
  divisionId: string
  customerId?: string
  phones: string[]
  types: number[]
}
