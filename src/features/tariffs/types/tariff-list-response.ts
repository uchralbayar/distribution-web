export type TariffListResponse = {
  id: string
  type: {
    id: number
    name: string
    description: string
  }
  saleType: {
    id: number
    name: string
    description: string
  }
  priority: {
    id: number
    name: string
    description: string
  }
  beginDate: string
  EndDate?: string
  price: number
  createdBy: string
  createdOn: string
  modifiedBy?: string
  modifiedOn?: string
}
