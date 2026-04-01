import { z } from "zod"

export const __Entity__FilterSchema = z.object({
  search_term: z.string().optional(),
  include_deleted: z.boolean().optional(),
  page: z.number(),
  page_size: z.number(),
})

export type __Entity__FilterParams = z.infer<typeof __Entity__FilterSchema>

