import { z } from "zod"

export const CategoryFormSchema = z.object({
  name: z.string({ required_error: "Нэр оруулаагүй байна!" }),
  parentId: z.string({ required_error: "Ангилал сонгоогүй байна!" }),
  isActive: z.boolean(),
})

export type CategoryFormData = z.infer<typeof CategoryFormSchema>
