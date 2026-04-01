import { schema, addQueryParam, getQueryString } from "@/lib/filter-params"
import { z } from "zod"

export const InvoiceFilterSchema = schema.extend({
  statuses: z.number().array().optional(),
  division_ids: z.string().array().optional(),
})

export type InvoiceFilterParams = z.infer<typeof InvoiceFilterSchema>

export const getInvoiceFilterQuery = (params: InvoiceFilterParams, type: "url" | "api") => {
  var query = getQueryString(params, type)

  if (params.statuses?.length ?? 0 > 0) {
    params.statuses!.forEach((status) => {
      query = addQueryParam(query, "statuses", status.toString())
    })
  }

  if (params.division_ids?.length ?? 0 > 0) {
    params.division_ids!.forEach((division_ids) => {
      query = addQueryParam(query, "division_ids", division_ids)
    })
  }

  return query
}
