import { z } from "zod"

export const EmployeeFormSchema = z.object({
  code: z.string({ required_error: "Код оруулаагүй байна!" }),
  firstName: z.string({ required_error: "Нэр оруулаагүй байна!" }),
  lastName: z.string({ required_error: "Овог оруулаагүй байна!" }),
  divisionId: z.string({ required_error: "Салбар сонгоогүй байна!" }),
  customerId: z
    .string()
    .nullish()
    .transform((v) => v ?? null),
  phones: z
    .string()
    .array()
    .refine((arr) => arr.length > 1, {
      message: "Багадаа хоёр дугаар оруулна уу!",
    }),
  types: z.number({ required_error: "Төрөл сонгоогүй байна!" }).array(),
})

export type EmployeeFormData = z.infer<typeof EmployeeFormSchema>
