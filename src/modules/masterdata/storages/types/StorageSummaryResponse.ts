export type StorageSummaryResponse = {
  id: string
  code: string
  name: string
  divisionId: string
  divisionCode: string
  divisionName: string
  resource1: string | null
  resource2: string | null
  resource3: string | null
  isActive: boolean
  byIntegration: boolean
  cannotBeUsedAsMovementSource: boolean
  createdBy: string
  createdOn: string
  modifiedBy: string | null
  modifiedOn: string | null
  isDeleted: boolean
  deletedBy: string | null
  deletedOn: string | null
}
