import { z } from "zod"

export const IncomeItemSchema = z.object({
  id: z.string(),
  barcodeId: z.string(),
  productId: z.string(),
  productSku: z.string(),
  productName: z.string(),
  productProperty1: z.string(),
  outcomeQuantity: z.number(),
  incomeQuantity: z.number(),
  measureName: z.string(),
  quantityInBox: z.number(),
  receivedCommentType: z
    .object({
      id: z.number(),
      name: z.string(),
      description: z.string(),
    })
    .nullable(),
  returnQuantity: z.number(),
  differenceQuantity: z.number(),
  differenceReasonType: z
    .object({
      id: z.number(),
      name: z.string(),
      description: z.string(),
    })
    .nullable(),
})

export type IncomeItemResponse = z.infer<typeof IncomeItemSchema>
