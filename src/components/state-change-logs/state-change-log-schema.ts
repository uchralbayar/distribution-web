import { z } from "zod"

export const StateChangeLogSchema = z.object({
  id: z.string(),
  oldState: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  newState: z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
  }),
  changedBy: z.string(),
  changedOn: z.string(),
})

export type StateChangeLogResponse = z.infer<typeof StateChangeLogSchema>
