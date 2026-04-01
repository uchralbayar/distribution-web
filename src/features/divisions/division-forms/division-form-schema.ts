import { z } from "zod"

export const DivisionFormSchema = z.object({
  code: z.string({ required_error: "Салбарын код сонгоогүй байна!" }),
  name: z.string({ required_error: "Салбарын нэр оруулаагүй байна!" }),
  companyId: z.string({ required_error: "Компанийн код сонгоогүй байна!" }),
  customerId: z.string({ required_error: "Харилцагчийн код сонгоогүй байна!" }),
  isWarehouse: z.boolean(),
})

export type DivisionFormData = z.infer<typeof DivisionFormSchema>
