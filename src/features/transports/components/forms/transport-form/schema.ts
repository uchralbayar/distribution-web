import { z } from "zod"

export const TransportFormSchema = z.object({
  number: z.string({ required_error: "Улсын дугаар оруулаагүй байна!" }),
  modelId: z.string({ required_error: "Тээврийн хэрэгслийн төрөл сонгоогүй байна!" }),
  driverId: z.string({ required_error: "Жолооч сонгоогүй байна!" }),
  tonnage: z
    .number({ required_error: "Даац /тн/ оруулаагүй байна!" })
    .positive("Эзлэхүүн нь эерэг тоо байх ёстой!"),
  volume: z
    .number({ required_error: "Эзлэхүүн /м3/ оруулаагүй байна!" })
    .positive("Эзлэхүүн нь эерэг тоо байх ёстой!"),
})

export type TransportFormData = z.infer<typeof TransportFormSchema>
