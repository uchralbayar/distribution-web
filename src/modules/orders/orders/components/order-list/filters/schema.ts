import { getThisWeek } from "@/lib/date-range"
import { qp, write } from "@/lib/filter-params"
import { ReadonlyURLSearchParams } from "next/navigation"
import { z } from "zod"

const schema = z.object({
  // base
  search_term: z.string().optional(),
  begin_date: z.string().optional(),
  end_date: z.string().optional(),
  page: z.number(),
  page_size: z.number(),

  // specific filters
  types: z.number().array().optional(),
  movement_types: z.number().array().optional(),
  priorities: z.number().array().optional(),
  customer_ids: z.string().array().optional(),
  aimag_ids: z.string().array().optional(),
  soum_ids: z.string().array().optional(),
  bag_ids: z.string().array().optional(),
  from_storage_ids: z.string().array().optional(),
  is_prepared_immediately: z.boolean().optional(),
  created_by_storage_ids: z.string().array().optional(),
  statuses: z.number().array().optional(),
  include_deleted: z.boolean().optional(),
})

export type OrderFilterParams = z.infer<typeof schema>

const toISO = (d: Date) => d.toLocaleDateString("en-CA")

const fromUrl = (sp: ReadonlyURLSearchParams): OrderFilterParams => {
  const thisWeek = getThisWeek()
  return schema.parse({
    search_term: qp.str(sp, "search_term"),
    begin_date: qp.str(sp, "begin_date") ?? (thisWeek.from ? toISO(thisWeek.from) : undefined),
    end_date: qp.str(sp, "end_date") ?? (thisWeek.to ? toISO(thisWeek.to) : undefined),
    page: qp.int(sp, "page", 1),
    page_size: qp.int(sp, "page_size", 10),

    types: qp.intList(sp, "types"),
    movement_types: qp.intList(sp, "movement_types"),
    priorities: qp.intList(sp, "priorities"),
    customer_ids: qp.list(sp, "customer_ids"),
    aimag_ids: qp.list(sp, "aimag_ids"),
    soum_ids: qp.list(sp, "soum_ids"),
    bag_ids: qp.list(sp, "bag_ids"),
    from_storage_ids: qp.list(sp, "from_storage_ids"),
    is_prepared_immediately: qp.bool(sp, "is_prepared_immediately"),
    created_by_storage_ids: qp.list(sp, "created_by_storage_ids"),
    statuses: qp.intList(sp, "statuses"),
    include_deleted: qp.bool(sp, "include_deleted"),
  })
}

const toUrl = (params: OrderFilterParams) => {
  const sp = new URLSearchParams()
  write.str(sp, "search_term", params.search_term)
  write.str(sp, "begin_date", params.begin_date)
  write.str(sp, "end_date", params.end_date)
  write.int(sp, "page", params.page, 1)
  write.int(sp, "page_size", params.page_size, 10)

  write.list(sp, "types", params.types)
  write.list(sp, "movement_types", params.movement_types)
  write.list(sp, "priorities", params.priorities)
  write.list(sp, "customer_ids", params.customer_ids)
  write.list(sp, "aimag_ids", params.aimag_ids)
  write.list(sp, "soum_ids", params.soum_ids)
  write.list(sp, "bag_ids", params.bag_ids)
  write.list(sp, "from_storage_ids", params.from_storage_ids)
  write.bool(sp, "is_prepared_immediately", params.is_prepared_immediately)
  write.list(sp, "created_by_storage_ids", params.created_by_storage_ids)
  write.list(sp, "statuses", params.statuses)
  write.bool(sp, "include_deleted", params.include_deleted, false)

  return sp.toString()
}

const resetKeys: (keyof OrderFilterParams)[] = [
  "search_term",
  "begin_date",
  "end_date",
  "types",
  "movement_types",
  "priorities",
  "customer_ids",
  "aimag_ids",
  "soum_ids",
  "bag_ids",
  "from_storage_ids",
  "is_prepared_immediately",
  "created_by_storage_ids",
  "statuses",
  "include_deleted",
]

export { fromUrl, toUrl, resetKeys }
