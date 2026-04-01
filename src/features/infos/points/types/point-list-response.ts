export type PointListResponse = {
  id: string
  code: string
  name: string
  addressDescription: string
  regionName: string
  customerCode: string
  customerName: string
  latitude: number
  longitude: number
  createdBy: string
  createdOn: string
  modifiedBy?: string
  modifiedOn?: string
  isDeleted: boolean
}
