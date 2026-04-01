import { z } from "zod"

export const DivisionByCustomerSchema = z.object({
  id: z.string(),
  code: z.string(),
  name: z.string(),
  customerName: z.string().optional(),
})

export type DivisionByCustomerResponse = z.infer<typeof DivisionByCustomerSchema>
