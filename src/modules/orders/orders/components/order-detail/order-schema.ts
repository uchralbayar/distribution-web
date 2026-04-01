import { ProductSchema } from "./product-list/product-schema"
import { StateChangeLogSchema } from "@/components/state-change-logs/state-change-log-schema"
import { z } from "zod"

export const OrderSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  type: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  movementType: z
    .object({
      id: z.number(),
      name: z.string(),
      description: z.string(),
    })
    .nullable(),
  priority: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  customerId: z.string().nullable(),
  customerPointId: z.string().nullable(),
  customerCode: z.string().nullable(),
  customerName: z.string(),
  customerPhones: z.array(z.string()),
  customerAddress: z.object({
    aimagId: z.string().nullable(),
    soumId: z.string().nullable(),
    bagId: z.string().nullable(),
    detail: z.string(),
  }),
  customerAddressDescription: z.string(),
  customerNote: z.string().nullable(),
  resource1: z.string().nullable(),
  resource2: z.string().nullable(),
  resource3: z.string().nullable(),
  externalId: z.string().nullable(),
  preparationProgress: z.number(),
  deliveryProgress: z.number(),
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  createdByStorageId: z.string(),
  createdByStorageCode: z.string(),
  createdByStorageName: z.string(),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
  lineItems: ProductSchema.array(),
  statusChanges: StateChangeLogSchema.array(),
})

export type OrderResponse = z.infer<typeof OrderSchema>
