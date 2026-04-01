import { AddressTypeSchema } from "@/features/addresses2/types/address-type"
import { object, z } from "zod"

export const LocationFormSchema = z.object({
  objectType: z
    .preprocess(
      (val) => {
        if (typeof val === "string") return parseFloat(val)
        return val
      },
      z.number({
        required_error: "Харилцагчийн төрөл сонгоогүй байна!",
      })
    )
    .default(0),
  customerId: z.string().default(""),
  pointId: z.string().default(""),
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

export type LocationFormData = z.infer<typeof LocationFormSchema>
