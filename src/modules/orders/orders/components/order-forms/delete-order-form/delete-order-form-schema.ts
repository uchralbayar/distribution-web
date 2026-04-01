import { z } from "zod"

export const DeleteOrderFormSchema = z
  .object({
    reasonType: z.string({ required_error: "Шалтгааны төрөл сонгоогүй байна!" }),
    reasonNote: z.string().optional(),
  })
  .refine((data) => data.reasonType !== "9" || (!!data.reasonNote && data.reasonNote.trim() !== ""), {
    path: ["reasonNote"],
    message: "Тайлбар оруулна уу",
  })

export type DeleteOrderFormData = z.infer<typeof DeleteOrderFormSchema>
