import { z } from "zod"

export const TransportModelFormSchema = z.object({
  name: z.string({ required_error: "Нэр оруулаагүй байна!" }),
  description: z.string({ required_error: "Код оруулаагүй байна!" }),
})

export type TransportModelFormData = z.infer<typeof TransportModelFormSchema>
