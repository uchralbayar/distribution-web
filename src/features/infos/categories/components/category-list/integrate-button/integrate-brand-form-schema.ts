import { z } from "zod"

export const IntegrateCategoryFormSchema = z.object({
  name: z.string({ required_error: "Нэр оруулаагүй байна!" }),
  parentId: z.string({ required_error: "Ангилал сонгоогүй байна!" }),
  isActive: z.boolean(),
})

export type IntegrateCategoryData = z.infer<typeof IntegrateCategoryFormSchema>
