import { __Entity__FilterParams, __Entity__FilterSchema } from "./schema"
import { __Entity__Constants } from "../../constants"
import { qp, write } from "@/lib/filter-params"
import { ReadonlyURLSearchParams } from "next/navigation"

export const fromUrl = (sp: ReadonlyURLSearchParams) =>
  __Entity__FilterSchema.parse({
    search_term: qp.str(sp, "search_term"),
    include_deleted: qp.bool(sp, "include_deleted"),
    page: qp.int(sp, "page", 1),
    page_size: qp.int(sp, "page_size", __Entity__Constants.ui.pageSize),
  })

export const toUrl = (params: __Entity__FilterParams) => {
  const sp = new URLSearchParams()
  write.str(sp, "search_term", params.search_term)
  write.bool(sp, "include_deleted", params.include_deleted, false)
  write.int(sp, "page", params.page, 1)
  write.int(sp, "page_size", params.page_size, __Entity__Constants.ui.pageSize)
  return sp.toString()
}

export const resetKeys: (keyof __Entity__FilterParams)[] = ["search_term", "include_deleted"]

