import { z } from "zod"

export const BarcodeFormSchema = z.object({
  barcode: z.string({ required_error: "Баркод оруулаагүй байна!" }),
  name: z.string({ required_error: "Нэр оруулаагүй байна!" }),
  productId: z.string({ required_error: "Бараа сонгоогүй байна!" }),
  quantity: z.string({ required_error: "Тоо хэмжээ оруулаагүй байна!" }),
})

export type BarcodeFormData = z.infer<typeof BarcodeFormSchema>
