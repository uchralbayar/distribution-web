import { OrderConstants } from "../../constants"
import { OrderFilterParams, OrderFilterSchema } from "./schema"
import { qp, write } from "@/lib/filter-params"
import { ReadonlyURLSearchParams } from "next/navigation"

export const fromUrl = (sp: ReadonlyURLSearchParams) =>
  OrderFilterSchema.parse({
    search_term: qp.str(sp, "search_term"),
    include_deleted: qp.bool(sp, "include_deleted"),
    page: qp.int(sp, "page", 1),
    page_size: qp.int(sp, "page_size", OrderConstants.ui.pageSize),
  })

export const toUrl = (params: OrderFilterParams) => {
  const sp = new URLSearchParams()
  write.str(sp, "search_term", params.search_term)
  write.bool(sp, "include_deleted", params.include_deleted, false)
  write.int(sp, "page", params.page, 1)
  write.int(sp, "page_size", params.page_size, OrderConstants.ui.pageSize)
  return sp.toString()
}

export const resetKeys: (keyof OrderFilterParams)[] = ["search_term", "include_deleted"]
