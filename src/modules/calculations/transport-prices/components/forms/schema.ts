import { z } from "zod"

export const schema = z.object({
  orderType: z.number({ required_error: "Захиалгын төрөл оруулаагүй байна!" }),
  orderPriority: z.number({ required_error: "Захиалгын төрөл оруулаагүй байна!" }),
  beginDate: z.string({ required_error: "Мөрдөгдөх огноо оруулаагүй байна!" }),
  shippingAmount: z
    .number({ required_error: "Тээврийн тариф оруулаагүй байна!" })
    .nonnegative("Тээврийн тариф нь тэг эсвэл эерэг тоо байх ёстой!"),
  distributingAmount: z
    .number({ required_error: "Ачигч, түгээгчийн тариф оруулаагүй байна!" })
    .nonnegative("Ачигч, түгээгчийн тариф нь тэг эсвэл эерэг тоо байх ёстой!"),
})
