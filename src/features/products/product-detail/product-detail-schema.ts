import { BarcodeSchema } from "./barcode-list/barcode-schema"
import { z } from "zod"

export const ProductDetailSchema = z.object({
  id: z.string(),
  sku: z.string(),
  name: z.string(),
  property1: z.string(),
  property2: z.string(),
  groupId: z.string(),
  groupName: z.string(),
  categoryId: z.string(),
  categoryName: z.string(),
  brandId: z.string(),
  brandName: z.string(),
  vendorId: z.string(),
  vendorCode: z.string(),
  vendorName: z.string(),
  height: z.number(),
  weight: z.number(),
  width: z.number(),
  length: z.number(),
  externalId: z.string().nullable(),
  sourceId: z.string(),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
  barcodes: BarcodeSchema.array(),
})

export type ProductDetailResponse = z.infer<typeof ProductDetailSchema>
