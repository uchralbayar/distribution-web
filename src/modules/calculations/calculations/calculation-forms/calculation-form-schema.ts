import { z } from "zod"

export const CalculationFormSchema = z.object({
  date: z.date({ required_error: "Огноо сонгоогүй байна!" }),
  description: z.string({ required_error: "Тооцооны утга оруулаагүй байна!" }),
})

export type CalculationFormData = z.infer<typeof CalculationFormSchema>
