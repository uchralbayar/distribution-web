import { z } from "zod"

export const BarcodeSchema = z.object({
  id: z.string(),
  name: z.string(),
  quantity: z.number(),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
})

export type BarcodeResponse = z.infer<typeof BarcodeSchema>
