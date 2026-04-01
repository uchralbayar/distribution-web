import { z } from "zod"

export const PointSchema = z.object({
  id: z.string(),
  name: z.string(),
  addressDescription: z.string(),
  regionName: z.string(),
  isDeleted: z.boolean(),
})

export type PointResponse = z.infer<typeof PointSchema>
