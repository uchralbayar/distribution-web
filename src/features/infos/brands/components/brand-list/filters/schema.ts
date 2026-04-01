import { addQueryParam } from "@/lib/filter-params"
import { ReadonlyURLSearchParams } from "next/navigation"
import { z } from "zod"

export const BrandFilterSchema = z.object({
  searchTerm: z.string().optional(),
  page: z
    .string()
    .optional()
    .transform((value) => new Number(value || 1)),
  pageSize: z
    .string()
    .optional()
    .transform((value) => new Number(value || 10)),
})

export type BrandFilterParams = z.infer<typeof BrandFilterSchema>

export const getBrandFilterParams = (searchParams: ReadonlyURLSearchParams) => {
  const parsedFilter = BrandFilterSchema.safeParse({
    searchTerm: searchParams.get("search_term") || undefined,
    page: searchParams.get("page") || undefined,
    pageSize: searchParams.get("page_size") || undefined,
  })

  if (!parsedFilter.success) {
    throw new Error(parsedFilter.error.message)
  }

  return parsedFilter.data
}

export const getBrandFilterQuery = (params: BrandFilterParams) => {
  var query = ""
  query = addQueryParam(query, "search_term", params.searchTerm)
  query = addQueryParam(query, "page", `${params.page}`)
  query = addQueryParam(query, "page_size", `${params.pageSize}`)
  return query
}
