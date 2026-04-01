import { z } from "zod"

export const ProductFormSchema = z.object({
  code: z.string({ required_error: "Код оруулаагүй байна!" }),
  name: z.string({ required_error: "Нэр оруулаагүй байна!" }),
})

export type ProductFormData = z.infer<typeof ProductFormSchema>
