import { z } from "zod"

export const ProductSchema = z.object({
  orderId: z.string(),
  orderNumber: z.string(),
  customerId: z.string().nullable(),
  customerCode: z.string().nullable(),
  customerName: z.string().nullable(),
  goodsIssueId: z.string(),
  goodsIssueNumber: z.string(),
  storageId: z.string(),
  storageCode: z.string(),
  storageName: z.string(),
  distributeId: z.string(),
  distributeNumber: z.string(),
  totalDistance: z.number(),
  productId: z.string(),
  productSku: z.string(),
  productName: z.string(),
  productVolume: z.number(),
  quantity: z.number(),
  totalVolume: z.number(),
  tariff: z.number(),
  totalAmount: z.number(),
})

export type ProductResponse = z.infer<typeof ProductSchema>
