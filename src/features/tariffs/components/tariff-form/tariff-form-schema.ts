import { z } from "zod"

export const TariffFormSchema = z.object({
  type: z.string({ required_error: "Тарифын төрөл сонгоогүй байна!" }),
  saleType: z.string({ required_error: "Бараа гаргалтын төрөл сонгоогүй байна!" }),
  priority: z.string({ required_error: "Чухалын зэрэг сонгоогүй байна!" }),
  beginDate: z.date({ required_error: "Эхлэх огноо оруулаагүй байна!" }),
  price: z
    .preprocess(
      (val) => {
        if (typeof val === "string") return parseFloat(val)
        return val
      },
      z.number({
        required_error: "Тариф оруулаагүй байна!",
        invalid_type_error: "Зөвхөн тоо оруулна уу!",
      })
    )
    .refine((arr) => arr > 0, {
      message: "Тариф 0-ээс их байх ёстой!",
    }),
})

export type TariffFormData = z.infer<typeof TariffFormSchema>
