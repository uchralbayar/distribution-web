import { PackageSchema } from "./package-list/package-schema"
import { z } from "zod"

export const ShipmentDetailSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  storageId: z.string(),
  storageCode: z.string(),
  storageName: z.string(),
  distributeId: z.string(),
  distributeNumber: z.string(),
  driverId: z.string(),
  driverName: z.string(),
  distributorId: z.string(),
  distributorName: z.string(),
  transportId: z.string(),
  transportModel: z.string(),
  transportNumber: z.string(),
  transportVolume: z.number(),
  transportTonnage: z.number(),
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  totalRealVolume: z.number(),
  totalRealTonnage: z.number(),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
  packages: PackageSchema.array(),
})

export type ShipmentDetailResponse = z.infer<typeof ShipmentDetailSchema>
