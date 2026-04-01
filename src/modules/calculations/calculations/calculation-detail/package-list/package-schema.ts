import { z } from "zod"

export const PackageSchema = z.object({
  id: z.string(),
  number: z.string(),
  goodsIssueId: z.string(),
  goodsIssueNumber: z.string(),
  orderId: z.string(),
  orderNumber: z.string(),
  deliveryId: z.string().nullable(),
  deliveryNumber: z.string().nullable(),
  distributeId: z.string(),
  distributeNumber: z.string(),
  tariff: z.number(),
  distance: z.number(),
  calculateDistanceStatus: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  calculateDistanceFailedError: z.string(),
})

export type PackageResponse = z.infer<typeof PackageSchema>
