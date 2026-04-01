import { z } from "zod"

export const __Entity__FormSchema = z.object({
  code: z.string({ required_error: "Код оруулаагүй байна!" }),
  name: z.string({ required_error: "Нэр оруулаагүй байна!" }),
})

export type __Entity__FormData = z.infer<typeof __Entity__FormSchema>

