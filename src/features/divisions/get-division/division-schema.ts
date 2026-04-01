import { z } from "zod"

export const DivisionSchema = z.object({
  id: z.string(),
  code: z.string(),
  name: z.string(),
  isWarehouse: z.boolean(),
  companyId: z.string().optional().nullable(),
  companyName: z.string().optional(),
  customerId: z.string().optional().nullable(),
  customerName: z.string().optional(),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
})

export type DivisionResponse = z.infer<typeof DivisionSchema>
