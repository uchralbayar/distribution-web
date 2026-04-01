import { z } from "zod"

export const UserFormSchema = z.object({
  name: z.string({ required_error: "Нэвтрэх нэр оруулаагүй байна!" }),
  email: z.string({ required_error: "Имэйл оруулаагүй байна!" }),
  employeeId: z.string().optional(),
  roles: z.array(z.number()),
})

export type UserFormData = z.infer<typeof UserFormSchema>
