import { z } from "zod"

export const CalculationSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  description: z.string(),
  distributeCount: z.number().optional(),
  invoiceCount: z.number(),
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  totalVolume: z.number(),
  totalDistance: z.number(),
  totalAmount: z.number(),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
})

export type CalculationResponse = z.infer<typeof CalculationSchema>
