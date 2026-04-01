import { schema, addQueryParam, getQueryString } from "@/lib/filter-params"
import { z } from "zod"

export const PurchaseOrderFilterSchema = schema.extend({
  storage_ids: z.string().array().optional(),
  from_storage_ids: z.string().array().optional(),
  send_statuses: z.number().array().optional(),
})

export type PurchaseOrderFilterParams = z.infer<typeof PurchaseOrderFilterSchema>

export const getPurchaseOrderFilterQuery = (params: PurchaseOrderFilterParams, type: "url" | "api") => {
  var query = getQueryString(params, type)

  if (params.storage_ids?.length ?? 0 > 0) {
    params.storage_ids!.forEach((storage_ids) => {
      query = addQueryParam(query, "storage_ids", storage_ids)
    })
  }

  if (params.from_storage_ids?.length ?? 0 > 0) {
    params.from_storage_ids!.forEach((storage_ids) => {
      query = addQueryParam(query, "from_storage_ids", storage_ids)
    })
  }

  if (params.send_statuses?.length ?? 0 > 0) {
    params.send_statuses!.forEach((status) => {
      query = addQueryParam(query, "send_statuses", status.toString())
    })
  }

  return query
}
