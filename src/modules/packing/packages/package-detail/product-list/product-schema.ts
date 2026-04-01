import { z } from "zod"

export const ProductSchema = z.object({
  id: z.string(),
  barcodeId: z.string(),
  productId: z.string(),
  productSku: z.string(),
  productName: z.string(),
  productProperty1: z.string(),
  productVolume: z.number(),
  productWeight: z.number(),
  quantity: z.number(),
  receivedQuantity: z.number(),
  returnQuantity: z.number(),
  returnReasonType: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  storageId: z.string(),
  storageCode: z.string(),
  storageName: z.string(),
  goodsPreparerId: z.string(),
  goodsPreparerName: z.string(),
  totalVolume: z.number(),
  totalWeight: z.number(),
  volume: z.number(),
})

export type ProductResponse = z.infer<typeof ProductSchema>
