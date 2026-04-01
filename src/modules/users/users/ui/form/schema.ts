import { z } from "zod"

export const UserFormSchema = z.object({
  name: z.string().min(1, "Нэвтрэх нэр оруулаагүй байна!"),
  email: z.string().email("Имэйл оруулаагүй байна!"),
  employeeId: z
    .string()
    .nullish()
    .transform((x) => x ?? null),
  roles: z.array(z.number()),
})

export type UserFormData = z.infer<typeof UserFormSchema>
