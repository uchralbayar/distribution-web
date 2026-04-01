import { string, z } from "zod"

export const DeliverySchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  customerName: z.string(),
  customerPhones: z.any(),
  customerAddress: z
    .object({
      aimagId: z.string() ?? "",
      soumId: z.string() ?? "",
      bagId: z.string() ?? "",
      description: z.string() ?? "",
    })
    .nullable(),
  orderId: z.string(),
  orderNumber: z.string(),
  distributeId: z.string(),
  distributeNumber: z.string(),
  driverName: z.string(),
  driverPhones: z.any(),
  distributorName: z.string(),
  distributorPhones: z.any(),
  packageCount: z.number(),
  totalQuantity: z.number(),
  totalReturnQuantity: z.number(),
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
  messageSendingOn: z.string().nullable(),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
})

export type DeliveryResponse = z.infer<typeof DeliverySchema>
