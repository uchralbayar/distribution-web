import { z } from "zod"

export const DivisionFilterSchema = z.object({
  search_term: z.string().optional(),
  company_ids: z.string().array().optional(),
  include_deleted: z.boolean().optional(),
  page: z.number(),
  page_size: z.number(),
})

export type DivisionFilterParams = z.infer<typeof DivisionFilterSchema>
