import { AddressType } from "@/features/addresses2/types/address-type"

export type UpdateBranchRequest = {
  id: string
  name: string
  address: AddressType
  regionId: string
}
