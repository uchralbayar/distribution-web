import { z } from "zod"

export const GoodsIssueFilterSchema = z.object({
  // base
  search_term: z.string().optional(),
  begin_date: z.string().optional(),
  end_date: z.string().optional(),
  page: z.number().optional(),
  page_size: z.number().optional(),

  // specific filters
  from_storage_ids: z.string().array().optional(),
  goods_preparer_ids: z.string().array().optional(),
  vendor_ids: z.string().array().optional(),
  brand_ids: z.string().array().optional(),
  order_types: z.number().array().optional(),
  movement_types: z.number().array().optional(),
  order_created_by_storage_ids: z.string().array().optional(),
  aimag_ids: z.string().array().optional(),
  soum_ids: z.string().array().optional(),
  bag_ids: z.string().array().optional(),
  is_prepared_immediately: z.boolean().optional(),
  statuses: z.number().array().optional(),
})

export type GoodsIssueFilterParams = z.infer<typeof GoodsIssueFilterSchema>
