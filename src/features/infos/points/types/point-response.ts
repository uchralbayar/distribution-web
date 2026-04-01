import { AddressType } from "@/features/addresses2/types/address-type"

export type PointResponse = {
  id: string
  code: string
  name: string
  address: AddressType
  regionId: string
  customerId: string
  longitude: number
  latitude: number
  createdBy: string
  createdOn: string
  modifiedBy?: string
  modifiedOn?: string
}
