import { ProductSchema } from "./product-list/product-schema"
import { SendResponseSchema } from "@/types/send-response-schema"
import { z } from "zod"

export const OutboundDeliveriesDetailSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  storageId: z.string(),
  storageCode: z.string(),
  storageName: z.string(),
  recieveStorageId: z.string(),
  recieveStorageCode: z.string(),
  recieveStorageName: z.string(),
  vendorId: z.string().nullable(),
  vendorCode: z.string().nullable(),
  vendorName: z.string().nullable(),
  purchaseOrderId: z.string(),
  purchaseOrderNumber: z.string(),
  sendToSap: SendResponseSchema,
  lineItems: ProductSchema.array(),
})

export type OutboundDeliveriesDetailResponse = z.infer<typeof OutboundDeliveriesDetailSchema>
