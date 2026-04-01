import { z } from "zod"

export const schema = z.object({
  code: z.string({ required_error: "Код оруулаагүй байна!" }),
  name: z.string({ required_error: "Нэр оруулаагүй байна!" }),
  divisionId: z.string({ required_error: "Салбар сонгоогүй байна!" }),
  resource1: z
    .string()
    .nullish()
    .transform((v) => v ?? null),
  resource2: z
    .string()
    .nullish()
    .transform((v) => v ?? null),
  resource3: z
    .string()
    .nullish()
    .transform((v) => v ?? null),
  cannotBeUsedAsMovementSource: z.boolean(),
  isActive: z.boolean(),
})

export type StorageFormData = z.infer<typeof schema>
