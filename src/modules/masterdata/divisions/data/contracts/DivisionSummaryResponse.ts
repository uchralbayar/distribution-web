export type DivisionSummaryResponse = {
  id: string
  code: string
  name: string
  isTrading: boolean
  companyId: string
  companyCode: string
  companyName: string
  customerId?: string
  customerCode?: string
  customerName?: string
  warehouseId?: string
  warehouseCode?: string
  warehouseName?: string
  resource1?: string
  resource2?: string
  resource3?: string
  byIntegration: boolean
  createdBy: string
  createdOn: string
  modifiedBy?: string
  modifiedOn?: string
  isDeleted: boolean
  deletedBy?: string
  deletedOn?: string
}
