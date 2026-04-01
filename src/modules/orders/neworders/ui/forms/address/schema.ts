import { OrderType } from "../../../data/contracts/types/OrderType"
import { z } from "zod"

export const AddressOrderFormSchema = z.object({
  number: z.string().optional().readonly(),
  date: z.date({ required_error: "Огноо шаардлагатай" }),
  priority: z.number({ required_error: "Чухалын зэрэг шаардлагатай" }),
  customerName: z.string().trim().min(1, "Харилцагчийн нэр шаардлагатай"),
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
  customerAddress: z.object({
    aimagId: z.string({ required_error: "Аймаг, нийслэл шаардлагатай" }),
    soumId: z.string({ required_error: "Сум, дүүрэг шаардлагатай" }),
    bagId: z.string({ required_error: "Баг, хороо шаардлагатай" }),
    detail: z.string({ required_error: "Дэлгэрэнгүй шаардлагатай" }),
  }),
  customerNote: z.string().nullish(),
  createdByStorageId: z.string({ required_error: "Үүсгэж буй байршил шаардлагатай" }),
})

export type AddressOrderFormData = z.infer<typeof AddressOrderFormSchema>
