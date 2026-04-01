import { z } from "zod"

export const OrderFilterSchema = z.object({
  search_term: z.string().optional(),
  include_deleted: z.boolean().optional(),
  page: z.number(),
  page_size: z.number(),
})

export type OrderFilterParams = z.infer<typeof OrderFilterSchema>
