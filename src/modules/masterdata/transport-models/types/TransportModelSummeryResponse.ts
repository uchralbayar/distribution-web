export type TransportModelSummaryResponse = {
  id: string
  code: string
  name: string
  description: string
  createdBy: string
  createdOn: string
  modifiedBy: string | null
  modifiedOn: string | null
  isDeleted: boolean
  deletedBy: string | null
  deletedOn: string | null
}
