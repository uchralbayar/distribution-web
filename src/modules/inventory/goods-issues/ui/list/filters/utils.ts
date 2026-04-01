import { GoodsIssueConstants } from "../../constants"
import { GoodsIssueFilterParams, GoodsIssueFilterSchema } from "./schema"
import { getThisWeek, toISO } from "@/lib/date-range"
import { qp, write } from "@/lib/filter-params"
import { ReadonlyURLSearchParams } from "next/navigation"

export const fromUrl = (sp: ReadonlyURLSearchParams) => {
  const thisWeek = getThisWeek()
  return GoodsIssueFilterSchema.parse({
    search_term: qp.str(sp, "search_term"),
    begin_date: qp.str(sp, "begin_date") ?? (thisWeek.from ? toISO(thisWeek.from) : undefined),
    end_date: qp.str(sp, "end_date") ?? (thisWeek.to ? toISO(thisWeek.to) : undefined),
    page: qp.int(sp, "page", 1),
    page_size: qp.int(sp, "page_size", GoodsIssueConstants.ui.pageSize),

    from_storage_ids: qp.list(sp, "from_storage_ids"),
    goods_preparer_ids: qp.list(sp, "goods_preparer_ids"),
    vendor_ids: qp.list(sp, "vendor_ids"),
    brand_ids: qp.list(sp, "brand_ids"),
    order_types: qp.intList(sp, "order_types"),
    movement_types: qp.intList(sp, "movement_types"),
    order_created_by_storage_ids: qp.list(sp, "order_created_by_storage_ids"),
    aimag_ids: qp.list(sp, "aimag_ids"),
    soum_ids: qp.list(sp, "soum_ids"),
    bag_ids: qp.list(sp, "bag_ids"),
    is_prepared_immediately: qp.bool(sp, "is_prepared_immediately"),
    statuses: qp.intList(sp, "statuses"),
  })
}

export const toUrl = (params: GoodsIssueFilterParams) => {
  const sp = new URLSearchParams()
  write.str(sp, "search_term", params.search_term)
  write.str(sp, "begin_date", params.begin_date)
  write.str(sp, "end_date", params.end_date)
  write.int(sp, "page", params.page, 1)
  write.int(sp, "page_size", params.page_size, GoodsIssueConstants.ui.pageSize)

  write.list(sp, "from_storage_ids", params.from_storage_ids)
  write.list(sp, "goods_preparer_ids", params.goods_preparer_ids)
  write.list(sp, "vendor_ids", params.vendor_ids)
  write.list(sp, "brand_ids", params.brand_ids)
  write.list(sp, "order_types", params.order_types)
  write.list(sp, "movement_types", params.movement_types)
  write.list(sp, "order_created_by_storage_ids", params.order_created_by_storage_ids)
  write.list(sp, "aimag_ids", params.aimag_ids)
  write.list(sp, "soum_ids", params.soum_ids)
  write.list(sp, "bag_ids", params.bag_ids)
  write.bool(sp, "is_prepared_immediately", params.is_prepared_immediately, false)
  write.list(sp, "statuses", params.statuses)
  return sp.toString()
}

export const resetKeys: (keyof GoodsIssueFilterParams)[] = [
  "search_term",
  "begin_date",
  "end_date",
  "from_storage_ids",
  "goods_preparer_ids",
  "vendor_ids",
  "brand_ids",
  "order_types",
  "movement_types",
  "order_created_by_storage_ids",
  "aimag_ids",
  "soum_ids",
  "bag_ids",
  "is_prepared_immediately",
  "statuses",
]
