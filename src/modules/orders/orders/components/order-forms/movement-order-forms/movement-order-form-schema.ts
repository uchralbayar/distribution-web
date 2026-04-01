import { z } from "zod"

export const MovementOrderFormSchema = z.object({
  number: z.string().optional().readonly(),
  date: z.date({ required_error: "Огноо сонгоогүй байна!" }),
  type: z.number({ required_error: "Төрөл сонгоогүй байна!" }),
  priority: z.number({ required_error: "Чухалын зэрэг сонгоогүй байна!" }),
  resource1: z.string().optional().nullable(),
  resource2: z.string().optional().nullable(),
  resource3: z.string().optional().nullable(),
  createdByStorageId: z.string({ required_error: "Үүсгэж буй байршил сонгоогүй байна!" }),
})

export type MovementOrderFormData = z.infer<typeof MovementOrderFormSchema>
