export type CustomerSummaryResponse = {
  id: string
  code: string
  name: string
  parentName: string
  registryNumber?: string
  phones: string[]
  groupId?: string
  groupName?: string
  addressDescription?: string
  latitude?: number
  longitude?: number
  regionId?: string
  regionName?: string
  resource1?: string
  pointCount: number
  createdBy: string
  createdOn: string
  modifiedBy?: string
  modifiedOn?: string
  isDeleted: boolean
  deletedBy?: string
  deletedOn?: string
}
