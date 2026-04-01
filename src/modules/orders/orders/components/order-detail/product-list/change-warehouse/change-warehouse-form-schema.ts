import { z } from "zod"

export const ChangeWarehouseFormSchema = z.object({
  storageId: z.string({ required_error: "Салбар сонгоогүй байна!" }),
  goodsPreparerId: z.string({ required_error: "Бараа бэлтгэгч сонгоогүй байна!" }),
})

export type ChangeWarehouseRequest = z.infer<typeof ChangeWarehouseFormSchema>
