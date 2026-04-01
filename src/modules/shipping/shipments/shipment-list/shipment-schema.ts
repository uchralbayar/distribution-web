import { z } from "zod"

export const ShipmenSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  storageId: z.string(),
  storageCode: z.string(),
  storageName: z.string(),
  packageCount: z.number(),
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  distributeId: z.string().optional().nullable(),
  distributeNumber: z.string().optional().nullable(),
  transportId: z.string(),
  transportNumber: z.string(),
  transportDriver: z.string(),
  transportVolume: z.number(),
  transportTonnage: z.number(),
  totalVolume: z.number(),
  totalWeight: z.number(),
  totalRealVolume: z.number(),
  totalRealTonnage: z.number(),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
})

export type ShipmentResponse = z.infer<typeof ShipmenSchema>
