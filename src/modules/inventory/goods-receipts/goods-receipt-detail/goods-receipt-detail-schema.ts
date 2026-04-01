import { LineItemSchema } from "./line-item-list/line-item-schema"
import { z } from "zod"

export const GoodsReceiptDetailSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  storageId: z.string(),
  storageCode: z.string(),
  storageName: z.string(),
  goodsIssueId: z.string(),
  goodsIssueNumber: z.string(),
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
  receivedBy: z.string().nullable(),
  receivedOn: z.string().nullable(),
  lineItems: LineItemSchema.array(),
})

export type GoodsReceiptDetailResponse = z.infer<typeof GoodsReceiptDetailSchema>
