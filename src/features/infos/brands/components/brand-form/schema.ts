import { z } from "zod"

export const BrandFormSchema = z.object({
  code: z.string({ required_error: "Бренд код оруулаагүй байна!" }),
  name: z.string({ required_error: "Бренд нэр оруулаагүй байна!" }),
  isActive: z.boolean(),
})

export type BrandFormData = z.infer<typeof BrandFormSchema>
