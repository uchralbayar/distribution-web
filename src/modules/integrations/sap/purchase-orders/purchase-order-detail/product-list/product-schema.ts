import { z } from "zod"

export const ProductSchema = z.object({
  id: z.string(),
  barcodeId: z.string(),
  productId: z.string(),
  productSku: z.string(),
  productName: z.string(),
  productProperty1: z.string(),
  quantity: z.number(),
  price: z.number(),
})

export type ProductResponse = z.infer<typeof ProductSchema>
