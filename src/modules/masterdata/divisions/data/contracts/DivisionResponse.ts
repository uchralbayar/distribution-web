export type DivisionResponse = {
  id: string
  code: string
  name: string
  isTrading: boolean
  companyId: string
  companyCode: string
  companyName: string
  customerId: string | null
  customerCode: string | null
  customerName: string | null
  warehouseId: string | null
  warehouseCode: string | null
  warehouseName: string | null
  resource1: string | null
  resource2: string | null
  resource3: string | null
  byIntegration: boolean
  createdBy: string
  createdOn: string
  modifiedBy: string | null
  modifiedOn: string | null
}
