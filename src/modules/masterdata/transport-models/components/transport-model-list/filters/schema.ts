import { qp, write } from "@/lib/filter-params"
import { ReadonlyURLSearchParams } from "next/navigation"
import { z } from "zod"

const schema = z.object({
  search_term: z.string().optional(),
  include_deleted: z.boolean().optional(),
  page: z.number(),
  page_size: z.number(),
})

type TransportModelFilterParams = z.infer<typeof schema>

const fromUrl = (sp: ReadonlyURLSearchParams) =>
  schema.parse({
    search_term: qp.str(sp, "search_term"),
    include_deleted: qp.bool(sp, "include_deleted"),
    page: qp.int(sp, "page", 1),
    page_size: qp.int(sp, "page_size", 10),
  })

const toUrl = (params: TransportModelFilterParams) => {
  const sp = new URLSearchParams()
  write.str(sp, "search_term", params.search_term)
  write.bool(sp, "include_deleted", params.include_deleted, false)
  write.int(sp, "page", params.page, 1)
  write.int(sp, "page_size", params.page_size, 10)
  return sp.toString()
}

const resetKeys: (keyof TransportModelFilterParams)[] = ["search_term", "include_deleted"]

export { type TransportModelFilterParams, fromUrl, toUrl, resetKeys }
