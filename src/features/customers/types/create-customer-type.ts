import { AddressType } from "@/features/addresses2/types/address-type"

export type CreateCustomerType = {
  code: string
  name: string
  parentName: string
  registryNumber?: string
  phones: string[]
  types: number[]
  address: AddressType
}
