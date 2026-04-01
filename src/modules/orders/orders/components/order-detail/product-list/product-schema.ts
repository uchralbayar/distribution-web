import { z } from "zod"

export const ProductSchema = z.object({
  id: z.string(),
  barcodeId: z.string(),
  productId: z.string(),
  productSku: z.string(),
  productName: z.string(),
  productProperty1: z.string().optional(),
  quantity: z.number(),
  storageId: z.string().optional(),
  storageCode: z.string().optional(),
  storageName: z.string().optional(),
  goodsPreparerId: z.string().optional(),
  goodsPreparerName: z.string().optional(),
})

export type ProductResponse = z.infer<typeof ProductSchema>
