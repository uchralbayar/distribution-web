import { schema, addQueryParam, getQueryString } from "@/lib/filter-params"
import { z } from "zod"

export const DistributeFilterSchema = schema.extend({
  statuses: z.number().array().optional(),
  transport_ids: z.string().array().optional(),
  distributor_ids: z.string().array().optional(),
  driver_ids: z.string().array().optional(),
})

export type DistributeFilterParams = z.infer<typeof DistributeFilterSchema>

export const getDistributeFilterQuery = (params: DistributeFilterParams, type: "url" | "api") => {
  var query = getQueryString(params, type)

  if (params.statuses?.length ?? 0 > 0) {
    params.statuses!.forEach((status) => {
      query = addQueryParam(query, "statuses", status.toString())
    })
  }

  if (params.transport_ids?.length ?? 0 > 0) {
    params.transport_ids!.forEach((transport) => {
      query = addQueryParam(query, "transport_ids", transport)
    })
  }

  if (params.distributor_ids?.length ?? 0 > 0) {
    params.distributor_ids!.forEach((distributor) => {
      query = addQueryParam(query, "distributor_ids", distributor)
    })
  }

  if (params.driver_ids?.length ?? 0 > 0) {
    params.driver_ids!.forEach((distributor) => {
      query = addQueryParam(query, "driver_ids", distributor)
    })
  }

  return query
}
