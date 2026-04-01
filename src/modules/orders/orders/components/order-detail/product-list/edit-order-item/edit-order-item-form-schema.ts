import { z } from "zod"

export const EditOrderItemFormSchema = z.object({
  barcodeId: z.string({ required_error: "Барааны баркод сонгоогүй байна!" }),
  quantity: z.string({ required_error: "Тоо хэмжээ оруулаагүй байна!" }),
})

export type EditOrderItemRequest = z.infer<typeof EditOrderItemFormSchema>
