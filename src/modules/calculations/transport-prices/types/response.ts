type Lookup = {
  id: number
  name: string
  description: string
}

export type TransportPriceResponse = {
  id: string
  orderType: Lookup
  orderPriority: Lookup
  beginDate: string
  shippingAmount: number
  distributingAmount: number
  isActive: boolean
  createdBy: string
  createdOn: string
  deletedOn: string | null
  modifiedBy: string | null
  modifiedOn: string | null
}
