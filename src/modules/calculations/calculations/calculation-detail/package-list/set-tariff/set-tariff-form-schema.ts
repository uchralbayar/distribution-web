import { z } from "zod"

export const SetTariffFormSchema = z.object({
  tariff: z.string({ required_error: "Тариф оруулаагүй байна!" }),
})

export type SetTariffFromData = z.infer<typeof SetTariffFormSchema>
