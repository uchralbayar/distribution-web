import { z } from "zod"

export const ChangeWarehouseToSelectedItemsFormSchema = z.object({
  storageId: z.string({ required_error: "Салбар сонгоогүй байна!" }),
  goodsPreparerId: z.string({ required_error: "Бараа бэлтгэгч сонгоогүй байна!" }),
})

export type ChangeWarehouseToSelectedItemsRequest = z.infer<typeof ChangeWarehouseToSelectedItemsFormSchema>
