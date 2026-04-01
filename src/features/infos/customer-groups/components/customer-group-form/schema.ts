import { z } from "zod"

export const CustomerGroupFormSchema = z.object({
  name: z.string({ required_error: "Нэвтрэх нэр оруулаагүй байна!" }),
  parentId: z.string({ required_error: "Нэвтрэх нэр оруулаагүй байна!" }),
})

export type CustomerGroupFormData = z.infer<typeof CustomerGroupFormSchema>
