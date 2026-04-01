import { z } from "zod"

export const GoodsReceiptSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  brandNames: z.string(),
  storageId: z.string(),
  storageCode: z.string(),
  storageName: z.string(),
  goodsIssueId: z.string(),
  goodsIssueNumber: z.string(),
  fromStorageId: z.string(),
  fromStorageCode: z.string(),
  fromStorageName: z.string(),
  vendorId: z.string().nullable(),
  vendorCode: z.string().nullable(),
  vendorName: z.string().nullable(),
  orderId: z.string(),
  orderNumber: z.string(),
  orderType: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  movementType: z
    .object({
      id: z.number(),
      name: z.string(),
      description: z.string(),
    })
    .nullable(),
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  skuCount: z.number(),
  totalQuantity: z.number(),
  totalReceivedQuantity: z.number(),
  createdBy: z.string(),
  createdOn: z.string(),
  modifiedBy: z.string().nullable(),
  modifiedOn: z.string().nullable(),
  receivedBy: z.string().nullable(),
  receivedOn: z.string().nullable(),
})

export type GoodsReceiptResponse = z.infer<typeof GoodsReceiptSchema>
