import { z } from "zod"

export const BarcodeDetailSchema = z.object({
  id: z.string(),
  name: z.string(),
  productId: z.string(),
  productSku: z.string(),
  productName: z.string(),
  quantity: z.number(),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
})

export type BarcodeDetailResponse = z.infer<typeof BarcodeDetailSchema>
