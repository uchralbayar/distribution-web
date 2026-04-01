import { AddressTypeSchema } from "@/features/addresses2/types/address-type"
import { z } from "zod"

export const PointFormSchema = z.object({
  code: z.string({ required_error: "Код оруулаагүй байна!" }),
  name: z.string({ required_error: "Нэр оруулаагүй байна!" }),
  customerId: z.string({ required_error: "Харилцагч сонгоогүй байна!" }),
  regionId: z.string({ required_error: "Бүсчлэл сонгоогүй байна!" }),
  address: AddressTypeSchema,
  latitude: z.preprocess(
    (val) => {
      if (typeof val === "string") return parseFloat(val)
      return val
    },
    z.number({
      required_error: "Өргөрөг оруулаагүй байна!",
      invalid_type_error: "Өргөрөг зөвхөн тоо байх ёстой!",
    })
  ),
  longitude: z.preprocess(
    (val) => {
      if (typeof val === "string") return parseFloat(val)
      return val
    },
    z.number({
      required_error: "Уртраг оруулаагүй байна!",
      invalid_type_error: "Уртраг зөвхөн тоо байх ёстой!",
    })
  ),
})

export type PointFormData = z.infer<typeof PointFormSchema>
