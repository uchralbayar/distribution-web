import { ProductSchema } from "./product-list/product-schema"
import { z } from "zod"

export const PackageSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  orderId: z.string(),
  orderNumber: z.string(),
  goodsIssueId: z.string(),
  goodsIssueNumber: z.string(),
  distributeNumber: z.string().nullable(),
  fromStorageId: z.string(),
  fromStorageCode: z.string(),
  fromStorageName: z.string(),
  description: z.string(),
  customerName: z.string().optional(),
  customerPhones: z.array(z.string()).optional(),
  customerAddress: z.string().optional(),
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
  lineItems: ProductSchema.array(),
})

export type PackageResponse = z.infer<typeof PackageSchema>
