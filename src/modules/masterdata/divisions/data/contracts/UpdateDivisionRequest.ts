export type UpdateDivisionRequest = {
  code: string
  name: string
  isTrading: boolean
  companyId: string
  customerId: string | null
  warehouseId: string | null
}
