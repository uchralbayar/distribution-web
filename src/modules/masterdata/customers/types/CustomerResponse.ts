import { type CustomerFormData } from "../components/customer-form/schema"

export type CustomerResponse = CustomerFormData & {
  id: string
  createdBy?: string
  createdOn?: string
  modifiedBy?: string | null
  modifiedOn?: string | null
  isDeleted?: boolean
  deletedBy?: string | null
  deletedOn?: string | null
}

