import { ICustomerAddressType } from "./customer-address-type"
import { AddressType } from "@/features/addresses2/types/address-type"

export interface ICustomerResponse {
  id: string
  code: string
  name: string
  parentName: string
  registryNumber: string
  phones?: string[]
  branches: ICustomerAddressType[]
  types: number[]
  address: AddressType
  createdBy?: string
  createdOn?: string
  modifiedBy?: string
  modifiedOn?: string
}
