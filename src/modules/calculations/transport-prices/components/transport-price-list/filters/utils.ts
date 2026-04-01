import { TransportPriceFilterParams, TransportPriceFilterSchema } from "./schema"
import { qp, write } from "@/lib/filter-params"
import { ReadonlyURLSearchParams } from "next/navigation"

export const fromUrl = (sp: ReadonlyURLSearchParams) =>
  TransportPriceFilterSchema.parse({
    order_types: qp.intList(sp, "order_types"),
    order_priorities: qp.intList(sp, "order_priorities"),
    begin_date: qp.str(sp, "begin_date"),
    end_date: qp.str(sp, "end_date"),
    isActive: qp.bool(sp, "isActive"),
    page: qp.int(sp, "page", 1),
    page_size: qp.int(sp, "page_size", 10),
  })

export const toUrl = (params: TransportPriceFilterParams) => {
  const sp = new URLSearchParams()
  write.list(sp, "order_types", params.order_types)
  write.list(sp, "order_priorities", params.order_priorities)
  write.str(sp, "begin_date", params.begin_date)
  write.str(sp, "end_date", params.end_date)
  write.bool(sp, "isActive", params.isActive)
  write.int(sp, "page", params.page, 1)
  write.int(sp, "page_size", params.page_size, 10)
  return sp.toString()
}

export const resetKeys: (keyof TransportPriceFilterParams)[] = [
  "order_types",
  "order_priorities",
  "begin_date",
  "end_date",
  "isActive",
]
