import { z } from "zod"

export const AddProductItemFormSchema = z.object({
  code: z.string({ required_error: "Код сонгоогүй байна!" }),
  name: z.string({ required_error: "Нэр оруулаагүй байна!" }),
  quantity: z.string({ required_error: "Тоо хэмжээ оруулаагүй байна!" }).optional(),
})

export type AddProductItemRequest = z.infer<typeof AddProductItemFormSchema>
