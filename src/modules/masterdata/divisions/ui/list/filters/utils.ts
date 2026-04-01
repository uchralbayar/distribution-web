import { DivisionConstants } from "../../constants"
import { DivisionFilterParams, DivisionFilterSchema } from "./schema"
import { qp, write } from "@/lib/filter-params"
import { ReadonlyURLSearchParams } from "next/navigation"

export const fromUrl = (sp: ReadonlyURLSearchParams) =>
  DivisionFilterSchema.parse({
    search_term: qp.str(sp, "search_term"),
    company_ids: qp.list(sp, "company_ids"),
    include_deleted: qp.bool(sp, "include_deleted"),
    page: qp.int(sp, "page", 1),
    page_size: qp.int(sp, "page_size", DivisionConstants.ui.pageSize),
  })

export const toUrl = (params: DivisionFilterParams) => {
  const sp = new URLSearchParams()
  write.str(sp, "search_term", params.search_term)
  write.list(sp, "company_ids", params.company_ids)
  write.bool(sp, "include_deleted", params.include_deleted, false)
  write.int(sp, "page", params.page, 1)
  write.int(sp, "page_size", params.page_size, DivisionConstants.ui.pageSize)
  return sp.toString()
}

export const resetKeys: (keyof DivisionFilterParams)[] = ["search_term", "company_ids", "include_deleted"]
