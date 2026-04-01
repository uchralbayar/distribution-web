import { UserConstants } from "../../constants"
import { UserFilterParams, UserFilterSchema } from "./schema"
import { qp, write } from "@/lib/filter-params"
import { ReadonlyURLSearchParams } from "next/navigation"

export const fromUrl = (sp: ReadonlyURLSearchParams) =>
  UserFilterSchema.parse({
    search_term: qp.str(sp, "search_term"),
    employee_ids: qp.list(sp, "employee_ids"),
    division_ids: qp.list(sp, "division_ids"),
    include_deleted: qp.bool(sp, "include_deleted"),
    page: qp.int(sp, "page", 1),
    page_size: qp.int(sp, "page_size", UserConstants.ui.pageSize),
  })

export const toUrl = (params: UserFilterParams) => {
  const sp = new URLSearchParams()
  write.str(sp, "search_term", params.search_term)
  write.list(sp, "employee_ids", params.employee_ids)
  write.list(sp, "division_ids", params.division_ids)
  write.bool(sp, "include_deleted", params.include_deleted, false)
  write.int(sp, "page", params.page, 1)
  write.int(sp, "page_size", params.page_size, UserConstants.ui.pageSize)
  return sp.toString()
}

export const resetKeys: (keyof UserFilterParams)[] = [
  "search_term",
  "employee_ids",
  "division_ids",
  "include_deleted",
]
