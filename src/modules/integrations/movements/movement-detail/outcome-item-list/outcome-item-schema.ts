import { z } from "zod"

export const OutcomeItemSchema = z.object({
  id: z.string(),
  barcodeId: z.string(),
  productId: z.string(),
  productSku: z.string(),
  productName: z.string(),
  productProperty1: z.string(),
  outcomeQuantity: z.number(),
  measureName: z.string(),
  quantityInBox: z.number(),
})

export type OutcomeItemResponse = z.infer<typeof OutcomeItemSchema>
