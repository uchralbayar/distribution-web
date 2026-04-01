import { z } from "zod"

export const AddressTypeSchema = z
  .object({
    aimagId: z.string().optional().nullable(),
    soumId: z.string().optional().nullable(),
    bagId: z.string().optional().nullable(),
    detail: z.string(),
  })
  .refine(
    (value) => {
      return value.bagId !== undefined
    },
    {
      message: "Баг, хороо сонгоно уу!",
    }
  )
  .refine((value) => value.detail !== "", {
    message: "Дэлгэрэнгүй хаяг оруулна уу!",
  })
  .refine((value) => value !== undefined && value != null, {
    message: "Хаяг сонгоогүй байна!",
  })

export type AddressType = z.infer<typeof AddressTypeSchema>

// export type AddressType = {
//   aimagId?: string
//   soumId?: string
//   bagId?: string
//   detail?: string
// }
