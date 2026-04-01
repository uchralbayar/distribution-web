import { AddressType } from "@/features/addresses2/types/address-type"

export type BranchResponseType = {
  id: string
  name: string
  address: AddressType
  regionId: string
  regionName: string
  createdBy?: string
  createdOn?: string
  modifiedBy?: string
  modifiedOn?: string
}
