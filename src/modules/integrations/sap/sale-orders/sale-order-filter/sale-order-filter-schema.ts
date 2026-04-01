import { schema, addQueryParam, getQueryString } from "@/lib/filter-params"
import { z } from "zod"

export const SaleOrderFilterSchema = schema.extend({
  storage_ids: z.string().array().optional(),
  send_statuses: z.number().array().optional(),
})

export type SaleOrderFilterParams = z.infer<typeof SaleOrderFilterSchema>

export const getSaleOrderFilterQuery = (params: SaleOrderFilterParams, type: "url" | "api") => {
  var query = getQueryString(params, type)

  if (params.storage_ids?.length ?? 0 > 0) {
    params.storage_ids!.forEach((storage_ids) => {
      query = addQueryParam(query, "storage_ids", storage_ids)
    })
  }

  if (params.send_statuses?.length ?? 0 > 0) {
    params.send_statuses!.forEach((status) => {
      query = addQueryParam(query, "send_statuses", status.toString())
    })
  }

  return query
}
