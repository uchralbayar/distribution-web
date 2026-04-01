import { AddressType } from "@/features/addresses2/types/address-type"

export type CreateCustomerRequest = {
  code: string
  name: string
  parentName: string
  registryNumber: string
  phones: string[]
  groupId: string
  address?: AddressType
  latitude: number
  longitude: number
  regionId: string
}
