export type LocationListResponse = {
  id: string
  objectId: string
  objectCode: string
  objectName: string
  objectType: number
  type: number
  addressDescription: string
  regionId: string
  regionCode: string
  regionName: string
  latitude: number
  longitude: number
  createdBy: string
  createdOn: string
  modifiedBy?: string
  modifiedOn?: string
  isDeleted: boolean
}
