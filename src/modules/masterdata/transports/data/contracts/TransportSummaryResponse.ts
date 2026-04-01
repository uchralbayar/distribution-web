export type TransportSummaryResponse = {
  id: string
  number: string
  driverId: string
  driverCode: string
  driverName: string
  modelId: string
  modelName: string
  tonnage: number
  volume: number
  divisionId: string
  divisionCode: string
  divisionName: string
  createdBy: string
  createdOn: string
  modifiedBy: string | null
  modifiedOn: string | null
  isDeleted: boolean
  deletedBy: string | null
  deletedOn: string | null
}
