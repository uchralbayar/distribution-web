import { qp, write } from "@/lib/filter-params"
import { ReadonlyURLSearchParams } from "next/navigation"
import { z } from "zod"

const schema = z.object({
  search_term: z.string().optional(),
  division_ids: z.string().array().optional(),
  include_deleted: z.boolean().optional(),
  page: z.number(),
  page_size: z.number(),
})

type StorageFilterParams = z.infer<typeof schema>

const fromUrl = (sp: ReadonlyURLSearchParams) =>
  schema.parse({
    search_term: qp.str(sp, "search_term"),
    division_ids: qp.list(sp, "division_ids"),
    include_deleted: qp.bool(sp, "include_deleted"),
    page: qp.int(sp, "page", 1),
    page_size: qp.int(sp, "page_size", 10),
  })

const toUrl = (params: StorageFilterParams) => {
  const sp = new URLSearchParams()
  write.str(sp, "search_term", params.search_term)
  write.list(sp, "division_ids", params.division_ids)
  write.bool(sp, "include_deleted", params.include_deleted, false)
  write.int(sp, "page", params.page, 1)
  write.int(sp, "page_size", params.page_size, 10)
  return sp.toString()
}

const resetKeys: (keyof StorageFilterParams)[] = ["search_term", "division_ids", "include_deleted"]

export { type StorageFilterParams, fromUrl, toUrl, resetKeys }
