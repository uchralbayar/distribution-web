import { z } from "zod"

export const DeliverySchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  orderId: z.string(),
  orderNumber: z.string(),
  customerName: z.string(),
  customerPhones: z.string().array(),
  customerAddress: z.object({
    aimagId: z.string(),
    soumId: z.string(),
    bagId: z.string(),
    description: z.string(),
  }),
  packageCount: z.number(),
  totalQuantity: z.number(),
  totalReturnQuantity: z.number(),
  distance: z.number(),
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
})

export type DeliveryResponse = z.infer<typeof DeliverySchema>
