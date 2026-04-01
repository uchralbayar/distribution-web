import { z } from "zod"

export const BarcodeFilterSchema = z.object({
  id: z.string(),
  name: z.string(),
  quantity: z.number(),
  productSku: z.string(),
  productName: z.string(),
})

export type BarcodeFilterResponse = z.infer<typeof BarcodeFilterSchema>
