import { z } from "zod"

export const DivisionFormSchema = z.object({
  code: z.string().min(1, "Код оруулаагүй байна!"),
  name: z.string().min(1, "Нэр оруулаагүй байна!"),
  isTrading: z.boolean(),
  companyId: z.string({ required_error: "Компани сонгоогүй байна!" }),
  customerId: z
    .string()
    .nullish()
    .transform((v) => v ?? null),
  warehouseId: z
    .string()
    .nullish()
    .transform((v) => v ?? null),
})

export type DivisionFormData = z.infer<typeof DivisionFormSchema>
