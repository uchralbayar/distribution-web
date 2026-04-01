import { z } from "zod"

export const schema = z
  .object({
    number: z.string().optional().readonly(),
    date: z.date({ required_error: "Огноо сонгоогүй байна!" }),
    transportId: z.string({ required_error: "Тээврийн хэрэгсэл сонгоогүй байна!" }),
    distributorId: z.string({ required_error: "Түгээгч сонгоогүй байна!" }),
    hasSupportStaff: z.boolean().default(false),
    supportStaffCount: z.string().optional().default("0"),
  })
  .superRefine(({ hasSupportStaff, supportStaffCount }, ctx) => {
    const count = Number(supportStaffCount ?? 0)
    if (hasSupportStaff && count <= 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Туслах ажилтан 0 байж болохгүй!",
        path: ["supportStaffCount"],
      })
    }
    if (!hasSupportStaff && count !== 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Туслах ажилтан сонгоогүй бол ажилтны тоо 0 байх ёстой!",
        path: ["hasSupportStaff"],
      })
    }
  })

export type DistributeFormData = z.infer<typeof schema>
