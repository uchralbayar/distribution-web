import { ProductSchema } from "./product-list/product-schema"
import { z } from "zod"

export const InvoiceDetailSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  description: z.string(),
  customerId: z.string(),
  customerCode: z.string(),
  customerName: z.string(),
  calculationId: z.string(),
  calculationNumber: z.string(),
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  returnReason: z.string().nullable(),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
  products: ProductSchema.array(),
})

export type InvoiceDetailResponse = z.infer<typeof InvoiceDetailSchema>
