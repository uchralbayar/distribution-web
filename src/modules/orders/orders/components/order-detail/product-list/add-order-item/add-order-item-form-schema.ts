import { z } from "zod"

export const AddOrderItemFormSchema = z.object({
  barcodeId: z.string({ required_error: "Барааны баркод сонгоогүй байна!" }),
  quantity: z.string({ required_error: "Тоо хэмжээ оруулаагүй байна!" }).optional(),
})

export type AddOrderItemRequest = z.infer<typeof AddOrderItemFormSchema>
