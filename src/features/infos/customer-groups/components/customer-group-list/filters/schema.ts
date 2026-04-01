import { addQueryParam } from "@/lib/filter-params"
import { ReadonlyURLSearchParams } from "next/navigation"
import { z } from "zod"

export const CustomerGroupFilterSchema = z.object({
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

export type CustomerGroupFilterParams = z.infer<typeof CustomerGroupFilterSchema>

export const getCustomerGroupFilterParams = (searchParams: ReadonlyURLSearchParams) => {
  const parsedFilter = CustomerGroupFilterSchema.safeParse({
    searchTerm: searchParams.get("search_term") || undefined,
    page: searchParams.get("page") || undefined,
    pageSize: searchParams.get("page_size") || undefined,
  })

  if (!parsedFilter.success) {
    throw new Error(parsedFilter.error.message)
  }

  return parsedFilter.data
}

export const getCustomerGroupFilterQuery = (params: CustomerGroupFilterParams) => {
  var query = ""
  query = addQueryParam(query, "search_term", params.searchTerm)
  query = addQueryParam(query, "is_include_deleted", `${params.isIncludeDeleted}`)
  query = addQueryParam(query, "page", `${params.page}`)
  query = addQueryParam(query, "page_size", `${params.pageSize}`)
  return query
}
