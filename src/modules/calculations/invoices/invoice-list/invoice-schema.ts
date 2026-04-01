import { z } from "zod"

export const InvoiceSchema = z.object({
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
  totalAmount: z.number(),
  totalVolume: z.number(),
  totalDistance: z.number(),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
})

export type InvoiceResponse = z.infer<typeof InvoiceSchema>
