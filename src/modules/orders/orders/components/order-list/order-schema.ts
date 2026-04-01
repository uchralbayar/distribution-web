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
  customerCode: z.string().nullable(),
  customerName: z.string(),
  customerPhones: z.array(z.string()),
  customerAddress: z.string(),
  customerNote: z.string().nullable(),
  fromStorages: z.array(z.string()),
  resource1: z.string().nullable(),
  resource2: z.string().nullable(),
  resource3: z.string().nullable(),
  externalId: z.string().nullable(),
  isPreparedImmediately: z.boolean(),
  deliveryProgress: z.number(),
  preparationProgress: z.number(),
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
  deletedReasonType: z
    .object({
      id: z.number(),
      name: z.string(),
      description: z.string(),
    })
    .nullable(),
  deletedReasonNote: z.string().nullable(),
  isDeleted: z.boolean(),
  deletedBy: z.string().nullable(),
  deletedOn: z.string().nullable(),
  skuCount: z.number(),
  totalQuantity: z.number(),
})

export type OrderResponse = z.infer<typeof OrderSchema>
