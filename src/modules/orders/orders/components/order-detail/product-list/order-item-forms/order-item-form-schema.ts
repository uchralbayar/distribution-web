import { z } from "zod"

export const OrderItemFormSchema = z.object({
  barcodeId: z.string({ required_error: "Барааны баркод сонгоогүй байна!" }).optional(),
  quantity: z.string({ required_error: "Тоо хэмжээ оруулаагүй байна!" }).optional(),
  divisionId: z.string({ required_error: "Салбарын код сонгоогүй байна!" }).optional(),
  goodsPreparerId: z.string({ required_error: "Бараа бэлтгэгчийн код сонгоогүй байна!" }).optional(),
})

export type OrderItemFormData = z.infer<typeof OrderItemFormSchema>
