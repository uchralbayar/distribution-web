import { z } from "zod"

export const TransportPriceFilterSchema = z.object({
  order_types: z.number().array().optional(),
  order_priorities: z.number().array().optional(),
  begin_date: z.string().optional(),
  end_date: z.string().optional(),
  isActive: z.boolean().optional(),
  page: z.number(),
  page_size: z.number(),
})

export type TransportPriceFilterParams = z.infer<typeof TransportPriceFilterSchema>
