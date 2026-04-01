import { ProductSchema } from "./product-list/product-schema"
import { RetrievedItemSchema } from "./retrieved-item-list/retrieved-item-schema"
import { RetrieveResponseSchema } from "@/types/retrieve-response-schema"
import { z } from "zod"

export const PurchaseOrderDetailSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  storageId: z.string(),
  storageCode: z.string(),
  storageName: z.string(),
  fromStorageId: z.string(),
  fromStorageCode: z.string(),
  fromStorageName: z.string(),
  vendorId: z.string().nullable(),
  vendorCode: z.string().nullable(),
  vendorName: z.string().nullable(),
  orderId: z.number(),
  orderNumber: z.number(),
  isOutboundDelivery: z.boolean(),
  priceRetrieve: RetrieveResponseSchema.nullable(),
  sapNumber: z.string(),
  sendStatus: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  sendError: z.string(),
  retrieveStatus: z
    .object({
      id: z.number(),
      name: z.string(),
      description: z.string(),
    })
    .nullable(),
  retrieveError: z.string().nullable(),
  lineItems: ProductSchema.array(),
  retrievedItems: RetrievedItemSchema.array(),
})

export type PurchaseOrderDetailResponse = z.infer<typeof PurchaseOrderDetailSchema>
