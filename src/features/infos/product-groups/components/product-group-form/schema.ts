import { z } from "zod"

export const ProductGroupFormSchema = z.object({
  name: z.string({ required_error: "Нэвтрэх нэр оруулаагүй байна!" }),
  parentId: z.string({ required_error: "Нэвтрэх нэр оруулаагүй байна!" }),
})

export type ProductGroupFormData = z.infer<typeof ProductGroupFormSchema>
