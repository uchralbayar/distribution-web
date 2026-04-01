import { AddressType } from "@/features/addresses2/types/address-type"

export type CreateOrUpdatePointRequest = {
  code: string
  name: string
  address?: AddressType
  latitude: number
  longitude: number
  customerId: string
  regionId: string
}
