import { z } from "zod"

export const ShipmentSchema = z.object({
  id: z.string().uuid(),
  number: z.string(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)"),
  distributeId: z.string().uuid(),
  distributeNumber: z.string(),
  storageId: z.string().uuid(),
  storageName: z.string(),
  distance: z.number(),
  totalVolume: z.number(),
})

export type ShipmentResponse = z.infer<typeof ShipmentSchema>
