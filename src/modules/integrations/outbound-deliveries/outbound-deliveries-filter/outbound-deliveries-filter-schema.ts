import { schema, addQueryParam, getQueryString } from "@/lib/filter-params"
import { z } from "zod"

export const OutboundDeliveriesFilterSchema = schema.extend({
  storage_ids: z.string().array().optional(),
  receive_storage_ids: z.string().array().optional(),
  vendor_ids: z.string().array().optional(),
  send_to_sap_statuses: z.number().array().optional(),
})

export type OutboundDeliveriesFilterParams = z.infer<typeof OutboundDeliveriesFilterSchema>

export const getOutboundDeliveriesFilterQuery = (
  params: OutboundDeliveriesFilterParams,
  type: "url" | "api"
) => {
  var query = getQueryString(params, type)

  if (params.storage_ids?.length ?? 0 > 0) {
    params.storage_ids!.forEach((ids) => {
      query = addQueryParam(query, "storage_ids", ids)
    })
  }

  if (params.receive_storage_ids?.length ?? 0 > 0) {
    params.receive_storage_ids!.forEach((ids) => {
      query = addQueryParam(query, "receive_storage_ids", ids)
    })
  }

  if (params.vendor_ids?.length ?? 0 > 0) {
    params.vendor_ids!.forEach((ids) => {
      query = addQueryParam(query, "vendor_ids", ids)
    })
  }

  if (params.send_to_sap_statuses?.length ?? 0 > 0) {
    params.send_to_sap_statuses!.forEach((status) => {
      query = addQueryParam(query, "send_to_sap_statuses", status.toString())
    })
  }

  return query
}
