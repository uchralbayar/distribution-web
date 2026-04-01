import { z } from "zod"

export const TransportFilterSchema = z.object({
  search_term: z.string().optional(),
  driver_ids: z.string().array().optional(),
  model_ids: z.string().array().optional(),
  include_deleted: z.boolean().optional(),
  page: z.number(),
  page_size: z.number(),
})

export type TransportFilterParams = z.infer<typeof TransportFilterSchema>
