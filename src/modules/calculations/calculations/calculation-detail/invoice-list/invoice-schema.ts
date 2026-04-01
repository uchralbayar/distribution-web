import { z } from "zod"

export const InvoiceSchema = z.object({
  id: z.string(),
  number: z.string(),
  customerId: z.string(),
  customerCode: z.string(),
  customerName: z.string(),
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  returnReason: z.string().nullable(),
  totalVolume: z.number(),
  totalDistance: z.number(),
  totalAmount: z.number(),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
})

export type InvoiceResponse = z.infer<typeof InvoiceSchema>
