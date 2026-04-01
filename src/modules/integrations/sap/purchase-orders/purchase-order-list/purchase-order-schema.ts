import { RetrieveResponseSchema } from "@/types/retrieve-response-schema"
import { z } from "zod"

export const PurchaseOrderSchema = z.object({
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
  orderNumber: z.string(),
  isOutboundDelivery: z.boolean(),
  priceRetrieve: RetrieveResponseSchema.nullable(),
  sapNumber: z.string(),
  sendStatus: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  sendError: z.string(),
  retrieveStatus: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  retrieveError: z.string(),
})

export type PurchaseOrderResponse = z.infer<typeof PurchaseOrderSchema>
