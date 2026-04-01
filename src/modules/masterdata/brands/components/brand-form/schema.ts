import { z } from "zod"

export const BrandFormSchema = z.object({
  code: z.string({ required_error: "Код оруулаагүй байна!" }),
  name: z.string({ required_error: "Нэр оруулаагүй байна!" }),
})

export type BrandFormData = z.infer<typeof BrandFormSchema>
