import { AddressType } from "@/features/addresses2/types/address-type"

export type LocationResponse = {
  id: string
  objectId: string
  objectCode: string
  objectName: string
  objectType: number
  address: AddressType
  regionId: string
  regionCode: string
  regionName: string
  longitude: number
  latitude: number
  createdBy: string
  createdOn: string
  modifiedBy?: string
  modifiedOn?: string
}
