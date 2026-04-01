import { AddressType } from "@/features/addresses2/types/address-type"

export type UpdateAddressOrderRequest = {
  date: Date
  priority: number
  customerName: string
  customerPhones: string[]
  customerAddress: AddressType
  customerNote?: string | null
  resource1?: string | null
  resource2?: string | null
  resource3?: string | null
  createdByStorageId: string
}
