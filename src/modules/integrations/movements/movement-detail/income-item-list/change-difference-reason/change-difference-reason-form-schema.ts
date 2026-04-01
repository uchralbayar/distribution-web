import { z } from "zod"

export const ChangeDifferenceReasonFormSchema = z.object({
  differenceReasonType: z.string({ required_error: "Шалтгаан сонгоогүй байна!" }),
})

export type ChangeDifferenceReasonRequest = z.infer<typeof ChangeDifferenceReasonFormSchema>
