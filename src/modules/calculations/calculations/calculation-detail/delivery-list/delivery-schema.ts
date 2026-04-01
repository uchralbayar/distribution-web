import { z } from "zod"

export const DeliverySchema = z.object({
  id: z.string(),
  number: z.string(),
  orderId: z.string(),
  orderNumber: z.string(),
  distributeId: z.string(),
  distributeNumber: z.string(),
  distance: z.number(),
})

export type DeliveryResponse = z.infer<typeof DeliverySchema>
