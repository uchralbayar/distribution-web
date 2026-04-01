import { AddressType } from "@/features/addresses2/types/address-type"

export type IAddBranchRequest = {
  name: string
  address: AddressType
  regionId: string
}
