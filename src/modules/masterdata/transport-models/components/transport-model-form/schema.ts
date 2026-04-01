import { z } from "zod"

export const schema = z.object({
  code: z.string({ required_error: "Код оруулаагүй байна!" }),
  name: z.string({ required_error: "Нэр оруулаагүй байна!" }),
})

export type TransportModelFormData = z.infer<typeof schema>
