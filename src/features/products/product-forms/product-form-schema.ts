import { z } from "zod"

export const ProductFormSchema = z.object({
  sku: z.string({ required_error: "Код оруулаагүй байна!" }),
  name: z.string({ required_error: "Нэр оруулаагүй байна!" }),
  groupId: z.string({ required_error: "Бүлэг сонгоогүй байна!" }),
  categoryId: z.string({ required_error: "Ангилал сонгоогүй байна!" }),
  brandId: z.string({ required_error: "Бренд сонгоогүй байна!" }),
  vendorId: z.string({ required_error: "Харилцагч сонгоогүй байна!" }),
  height: z.string({ required_error: "Өндөр оруулаагүй байна!" }),
  length: z.string({ required_error: "Урт оруулаагүй байна!" }),
  width: z.string({ required_error: "Өргөн оруулаагүй байна!" }),
  weight: z.string({ required_error: "Жин оруулаагүй байна!" }),
})

export type ProductFormData = z.infer<typeof ProductFormSchema>
