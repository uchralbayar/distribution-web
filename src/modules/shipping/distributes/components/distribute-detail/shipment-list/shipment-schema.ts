import { z } from "zod"

export const ShipmentSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  storageId: z.string(),
  storageCode: z.string(),
  storageName: z.string(),
  packageCount: z.number(),
  totalVolume: z.number(),
  totalWeight: z.number(),
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
})

export type ShipmentResponse = z.infer<typeof ShipmentSchema>
