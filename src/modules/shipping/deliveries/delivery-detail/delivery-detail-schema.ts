import { PackageSchema } from "./package-list/package-schema"
import { z } from "zod"

export const DeliveryDetailSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  verifyCode: z.string(),
  customerName: z.string(),
  customerPhones: z.array(z.string()),
  customerAddress: z.object({
    aimagId: z.string() ?? "",
    soumId: z.string() ?? "",
    bagId: z.string() ?? "",
    description: z.string() ?? "",
  }),
  orderId: z.string(),
  orderNumber: z.string(),
  distributeId: z.string(),
  distributeNumber: z.string(),
  driverName: z.string(),
  driverPhones: z.any(),
  distributorName: z.string(),
  distributorPhones: z.any(),
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  messageStatus: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  messageSendingOn: z.string(),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
  packages: PackageSchema.array(),
})

export type DeliveryDetailResponse = z.infer<typeof DeliveryDetailSchema>
