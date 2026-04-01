import { z } from "zod"

export const RetrieveResponseSchema = z.object({
  status: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  error: z.string().nullable(),
})

export type RetrieveResponse = z.infer<typeof RetrieveResponseSchema>
