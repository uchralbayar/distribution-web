import { z } from "zod"

export const StorageDistanceFormSchema = z.object({
  fromStorageId: z.string({ required_error: "Шилжүүлэх байршил сонгоогүй байна!" }),
  toStorageId: z.string({ required_error: "Хүлээн авах байршил сонгоогүй байна!" }),
  distance: z.string({ required_error: "Зай оруулаагүй байна!" }),
})

export type StorageDistanceFormData = z.infer<typeof StorageDistanceFormSchema>
