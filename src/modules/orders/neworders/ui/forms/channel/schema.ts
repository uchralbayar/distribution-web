import { z } from "zod"

export const ChannelOrderFormSchema = z.object({
  number: z.string().optional().readonly(),
  date: z.coerce.date({ required_error: "Огноо шаардлагатай" }),
  priority: z.coerce.number({ required_error: "Чухалын зэрэг шаардлагатай" }),
  customerId: z.string({ required_error: "Харилцагч шаардлагатай" }),
  customerPointId: z.string().nullish(),
  customerNote: z.string().nullish(),
  createdByStorageId: z.string({ required_error: "Үүсгэж буй байршил шаардлагатай" }),
})

export type ChannelOrderFormData = z.infer<typeof ChannelOrderFormSchema>
