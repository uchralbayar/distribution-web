import { ProductSchema } from "./product-list/product-schema"
import { z } from "zod"

export const SaleOrderDetailSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  storageId: z.string(),
  storageCode: z.string(),
  storageName: z.string(),
  customerId: z.string(),
  customerCode: z.string(),
  customerName: z.string(),
  vendorId: z.string().nullable(),
  vendorCode: z.string().nullable(),
  vendorName: z.string().nullable(),
  orderId: z.string(),
  orderNumber: z.number(),
  orderCreatedByStorageId: z.string(),
  orderCreatedByStorageCode: z.string(),
  orderCreatedByStorageName: z.string(),
  sapNumber: z.string(),
  sendStatus: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  sendError: z.string(),
  lineItems: ProductSchema.array(),
})

export type SaleOrderDetailResponse = z.infer<typeof SaleOrderDetailSchema>
