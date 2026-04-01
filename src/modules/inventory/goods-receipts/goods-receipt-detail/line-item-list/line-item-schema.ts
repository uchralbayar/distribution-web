import { z } from "zod"

export const LineItemSchema = z.object({
  id: z.string(),
  barcodeId: z.string(),
  productId: z.string(),
  productSku: z.string(),
  productName: z.string(),
  productProperty1: z.string(),
  quantity: z.number(),
  receivedQuantity: z.number(),
  receivedCommentType: z
    .object({
      id: z.number(),
      name: z.string(),
      description: z.string(),
    })
    .nullable(),
})

export type LineItemResponse = z.infer<typeof LineItemSchema>
