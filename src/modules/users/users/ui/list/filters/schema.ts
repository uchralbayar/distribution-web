import { z } from "zod"

export const UserFilterSchema = z.object({
  search_term: z.string().optional(),
  employee_ids: z.string().array().optional(),
  division_ids: z.string().array().optional(),
  include_deleted: z.boolean().optional(),
  page: z.number().optional(),
  page_size: z.number().optional(),
})

export type UserFilterParams = z.infer<typeof UserFilterSchema>
