import { z } from "zod"

export const CompanyFormSchema = z.object({
  code: z.string({ required_error: "Код оруулаагүй байна!" }),
  name: z.string({ required_error: "Нэр оруулаагүй байна!" }),
})

export type CompanyFormData = z.infer<typeof CompanyFormSchema>
