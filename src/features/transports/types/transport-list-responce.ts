import { IAntData } from "@/types/ant-data-types"

export type TransportListResponse = IAntData & {
  id: string
  modelId: string
  modelName: string
  driverId: string
  driverName: string
  number: string
  tonnage: number
  volume: number
  isDeleted: boolean
}
