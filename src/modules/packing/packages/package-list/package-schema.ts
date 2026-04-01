import { z } from "zod"

export const PackageSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  orderId: z.string(),
  orderNumber: z.string(),
  goodsIssueId: z.string(),
  goodsIssueNumber: z.string(),
  distributeNumber: z.string().optional().nullable(),
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  fromStorageId: z.string().optional().nullable(),
  fromStorageCode: z.string().optional(),
  fromStorageName: z.string().optional(),
  customerName: z.string(),
  customerPhones: z.array(z.string()),
  customerAddress: z.string(),
  customerNote: z.string().optional(),
  description: z.string().optional(),
  skuCount: z.number(),
  totalQuantity: z.number(),
  totalReceivedQuantity: z.number(),
  totalReturnQuantity: z.number(),
  totalVolume: z.number().optional().nullable(),
  totalWeight: z.number().optional().nullable(),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
})

export type PackageResponse = z.infer<typeof PackageSchema>
