import { qp, write } from "@/lib/filter-params"
import { ReadonlyURLSearchParams } from "next/navigation"
import { z } from "zod"

const schema = z.object({
  search_term: z.string().optional(),
  search_match: z.string().optional().default("equals"),
  product_ids: z.string().array().optional(),
  include_deleted: z.boolean().optional(),
  page: z.number().optional(),
  page_size: z.number().optional(),
})

type BarcodeFilterParams = z.infer<typeof schema>

const fromUrl = (sp: ReadonlyURLSearchParams) =>
  schema.parse({
    search_term: qp.str(sp, "search_term"),
    search_match: qp.str(sp, "search_match"),
    search_by: qp.str(sp, "search_by"),
    product_ids: qp.list(sp, "product_ids"),
    include_deleted: qp.bool(sp, "include_deleted"),
    page: qp.int(sp, "page", 1),
    page_size: qp.int(sp, "page_size", 10),
  })

const toUrl = (params: BarcodeFilterParams) => {
  const sp = new URLSearchParams()
  write.str(sp, "search_term", params.search_term)
  write.str(sp, "search_match", params.search_match)
  write.list(sp, "product_ids", params.product_ids)
  write.bool(sp, "include_deleted", params.include_deleted, false)
  write.int(sp, "page", params.page, 1)
  write.int(sp, "page_size", params.page_size, 10)
  return sp.toString()
}

const resetKeys: (keyof BarcodeFilterParams)[] = [
  "search_term",
  "search_match",
  "product_ids",
  "include_deleted",
]

export { type BarcodeFilterParams, fromUrl, toUrl, resetKeys }
