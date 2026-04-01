import { SendResponseSchema } from "@/types/send-response-schema"
import { z } from "zod"

export const OutboundDeliveriesSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  storageId: z.string(),
  storageCode: z.string(),
  storageName: z.string(),
  receiveStorageId: z.string(),
  receiveStorageCode: z.string(),
  receiveStorageName: z.string(),
  vendorId: z.string(),
  vendorCode: z.string(),
  vendorName: z.string(),
  purchaseOrderId: z.string(),
  purchaseOrderNumber: z.string(),
  sendToSap: SendResponseSchema,
})

export type OutboundDeliveriesResponse = z.infer<typeof OutboundDeliveriesSchema>
