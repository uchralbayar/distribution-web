import { z } from "zod"

export const IntegrateBrandFormSchema = z.object({
  code: z.string({ required_error: "Код оруулаагүй байна!" }),
  name: z.string({ required_error: "Нэр оруулаагүй байна!" }),
  isActive: z.boolean(),
})

export type IntegrateBrandData = z.infer<typeof IntegrateBrandFormSchema>
