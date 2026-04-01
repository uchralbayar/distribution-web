import { addQueryParam } from "@/lib/filter-params"
import { ReadonlyURLSearchParams } from "next/navigation"
import { z } from "zod"

export const CategoryFilterSchema = z.object({
  searchTerm: z.string().optional(),
  isIncludeDeleted: z.boolean().optional(),
  page: z
    .string()
    .optional()
    .transform((value) => new Number(value || 1)),
  pageSize: z
    .string()
    .optional()
    .transform((value) => new Number(value || 10)),
})

export type CategoryFilterParams = z.infer<typeof CategoryFilterSchema>

export const getCategoryFilterParams = (searchParams: ReadonlyURLSearchParams) => {
  const parsedFilter = CategoryFilterSchema.safeParse({
    searchTerm: searchParams.get("search_term") || undefined,
    page: searchParams.get("page") || undefined,
    pageSize: searchParams.get("page_size") || undefined,
  })

  if (!parsedFilter.success) {
    throw new Error(parsedFilter.error.message)
  }

  return parsedFilter.data
}

export const getCategoryFilterQuery = (params: CategoryFilterParams) => {
  var query = ""
  query = addQueryParam(query, "search_term", params.searchTerm)
  query = addQueryParam(query, "is_include_deleted", `${params.isIncludeDeleted}`)
  query = addQueryParam(query, "page", `${params.page}`)
  query = addQueryParam(query, "page_size", `${params.pageSize}`)
  return query
}
