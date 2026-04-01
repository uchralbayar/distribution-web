import { AddressTypeSchema } from "@/features/addresses2/types/address-type"
import { z } from "zod"

export const AddressOrderFormSchema = z.object({
  number: z.string().optional().readonly(),
  date: z.date({ required_error: "Огноо сонгоогүй байна!" }),
  priority: z.number({ required_error: "Чухалын зэрэг сонгоогүй байна!" }),
  customerName: z.string({ required_error: "Харилцагчийн нэр оруулаагүй байна!" }),
  customerPhones: z
    .array(z.string())
    .refine((arr) => arr.every((phone) => /^[0-9]+$/.test(phone)), {
      message: "Зөвхөн тоо оруулна уу!",
    })
    .refine((arr) => arr.length > 1, {
      message: "Багадаа хоёр дугаар оруулна уу!",
    })
    .refine((arr) => arr.every((phone) => phone.length === 8), {
      message: "Утасны дугаар 8 оронтой байх ёстой!",
    }),
  customerAddress: AddressTypeSchema,
  customerNote: z.string().optional().nullable(),
  resource1: z.string().optional().nullable(),
  resource2: z.string().optional().nullable(),
  resource3: z.string().optional().nullable(),
  createdByStorageId: z.string(),
})

export type AddressOrderFormData = z.infer<typeof AddressOrderFormSchema>
