import { z } from "zod"

export const SendResponseSchema = z.object({
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  value: z.string().nullable(),
  error: z.string().nullable(),
})

export type SendResponse = z.infer<typeof SendResponseSchema>
