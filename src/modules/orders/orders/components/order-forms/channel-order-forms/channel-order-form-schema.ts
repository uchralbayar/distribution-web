import { z } from "zod"

export const ChannelOrderFormSchema = z.object({
  number: z.string().optional().readonly(),
  date: z.date({ required_error: "Огноо сонгоогүй байна!" }),
  priority: z.number({ required_error: "Чухалын зэрэг сонгоогүй байна!" }),
  customerId: z.string({ required_error: "Харилцагч сонгоогүй байна!" }),
  customerPointId: z.string().optional(),
  customerNote: z.string().optional().nullable(),
  createdByStorageId: z.string({ required_error: "Үүсгэж буй байршил сонгоогүй байна!" }),
})

export type ChannelOrderFormData = z.infer<typeof ChannelOrderFormSchema>
