import { z } from "zod"

export const PackageSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  orderNumber: z.string(),
  deliveryId: z.string(),
  deliveryNumber: z.string(),
  skuCount: z.number(),
  totalWeight: z.number(),
  totalVolume: z.number(),
  description: z.string(),
})

export type PackageResponse = z.infer<typeof PackageSchema>
