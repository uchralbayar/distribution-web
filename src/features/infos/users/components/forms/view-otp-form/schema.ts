import { z } from "zod"

export const OtpFormSchema = z.object({
  value: z.string().optional(),
})

export type OtpFormData = z.infer<typeof OtpFormSchema>
