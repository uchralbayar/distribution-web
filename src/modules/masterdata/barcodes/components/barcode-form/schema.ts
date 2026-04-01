import { z } from "zod"

export const BarcodeFormSchema = z.object({
  code: z.string({ required_error: "Код оруулаагүй байна!" }),
  name: z.string({ required_error: "Нэр оруулаагүй байна!" }),
})

export type BarcodeFormData = z.infer<typeof BarcodeFormSchema>
