import { TransportConstants } from "../../constants"
import { TransportFilterParams, TransportFilterSchema } from "./schema"
import { qp, write } from "@/lib/filter-params"
import { ReadonlyURLSearchParams } from "next/navigation"

export const fromUrl = (sp: ReadonlyURLSearchParams) =>
  TransportFilterSchema.parse({
    search_term: qp.str(sp, "search_term"),
    driver_ids: qp.list(sp, "driver_ids"),
    model_ids: qp.list(sp, "model_ids"),
    include_deleted: qp.bool(sp, "include_deleted"),
    page: qp.int(sp, "page", 1),
    page_size: qp.int(sp, "page_size", TransportConstants.ui.pageSize),
  })

export const toUrl = (params: TransportFilterParams) => {
  const sp = new URLSearchParams()
  write.str(sp, "search_term", params.search_term)
  write.list(sp, "driver_ids", params.driver_ids)
  write.list(sp, "model_ids", params.model_ids)
  write.bool(sp, "include_deleted", params.include_deleted, false)
  write.int(sp, "page", params.page, 1)
  write.int(sp, "page_size", params.page_size, TransportConstants.ui.pageSize)
  return sp.toString()
}

export const resetKeys: (keyof TransportFilterParams)[] = [
  "search_term",
  "driver_ids",
  "model_ids",
  "include_deleted",
]
