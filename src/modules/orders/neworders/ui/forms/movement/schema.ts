import { z } from "zod"

export const MovementOrderFormSchema = z.object({
  number: z.string().optional().readonly(),
  date: z.coerce.date({ required_error: "Огноо шаардлагатай" }),
  priority: z.coerce.number({ required_error: "Чухалын зэрэг шаардлагатай" }),
  movementType: z.number({ required_error: "Төрөл шаардлагатай" }),
  createdByStorageId: z.string({ required_error: "Үүсгэж буй байршил шаардлагатай" }),
})

export type MovementOrderFormData = z.infer<typeof MovementOrderFormSchema>
