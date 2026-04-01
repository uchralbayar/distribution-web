import { AddressTypeSchema } from "@/features/addresses2/types/address-type"
import { z } from "zod"

export const CustomerFormSchema = z.object({
  code: z.string({ required_error: "Харилцагчийн код оруулаагүй байна!" }).default(""),
  name: z.string({ required_error: "Харилцагчийн нэр оруулаагүй байна!" }).default(""),
  parentName: z.string({ required_error: "Харилцагчийн овог оруулаагүй байна!" }),
  registryNumber: z.string({ required_error: "Регистрийн дугаар оруулаагүй байна!" }),
  phones: z.array(z.string()).refine((arr) => arr.length > 0, {
    message: "Дугаар оруулна уу!",
  }),
  groupId: z.string({ required_error: "Бүлэг сонгоогүй байна!" }),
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

export type CustomerFormData = z.infer<typeof CustomerFormSchema>
