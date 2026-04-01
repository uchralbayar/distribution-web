import { addQueryParam, getQueryString, schema } from "@/lib/filter-params"
import { z } from "zod"

export const ShipmentFilterSchema = schema.extend({
  statuses: z.number().array().optional(),
  storage_ids: z.string().array().optional(),
})

export type ShipmentFilterParams = z.infer<typeof ShipmentFilterSchema>

export const getShipmentFilterQuery = (params: ShipmentFilterParams, type: "url" | "api") => {
  var query = getQueryString(params, type)

  if (params.statuses?.length ?? 0 > 0) {
    params.statuses!.forEach((status) => {
      query = addQueryParam(query, "statuses", status.toString())
    })
  }

  if (params.storage_ids?.length ?? 0 > 0) {
    params.storage_ids!.forEach((storage) => {
      query = addQueryParam(query, "storage_ids", storage)
    })
  }

  return query
}
