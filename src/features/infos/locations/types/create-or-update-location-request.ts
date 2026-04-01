import { AddressType } from "@/features/addresses2/types/address-type"

export type CreateOrUpdateLocationRequest = {
  customerId?: string | null
  pointId?: string | null
  objectType?: number
  address?: AddressType
  latitude: number
  longitude: number
  regionId: string
}
