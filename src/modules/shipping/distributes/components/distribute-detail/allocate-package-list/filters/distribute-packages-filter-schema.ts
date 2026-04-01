import { schema, addQueryParam, getQueryString } from "@/lib/filter-params"
import { z } from "zod"

export const DistributePackagesFilterSchema = schema.extend({
  from_storage_ids: z.string().array().optional(),
  customer_ids: z.string().array().optional(),
  region_ids: z.string().array().optional(),
  aimag_ids: z.string().array().optional(),
  soum_ids: z.string().array().optional(),
  bag_ids: z.string().array().optional(),
  order_types: z.number().array().optional(),
  order_created_by_storage_ids: z.string().array().optional(),
  is_night_delivery: z.boolean().optional(),
  statuses: z.number().array().optional(),
})

export type DistributePackagesFilterParams = z.infer<typeof DistributePackagesFilterSchema>

export const getDistributePackagesFilterQuery = (
  params: DistributePackagesFilterParams,
  type: "url" | "api"
) => {
  var query = getQueryString(params, type)

  if (params.from_storage_ids?.length ?? 0 > 0) {
    params.from_storage_ids!.forEach((ids) => {
      query = addQueryParam(query, "from_storage_ids", ids)
    })
  }

  if (params.customer_ids?.length ?? 0 > 0) {
    params.customer_ids!.forEach((ids) => {
      query = addQueryParam(query, "customer_ids", ids)
    })
  }

  if (params.region_ids?.length ?? 0 > 0) {
    params.region_ids!.forEach((ids) => {
      query = addQueryParam(query, "region_ids", ids)
    })
  }

  if (params.aimag_ids?.length ?? 0 > 0) {
    params.aimag_ids!.forEach((ids) => {
      query = addQueryParam(query, "aimag_ids", ids)
    })
  }

  if (params.soum_ids?.length ?? 0 > 0) {
    params.soum_ids!.forEach((ids) => {
      query = addQueryParam(query, "soum_ids", ids)
    })
  }

  if (params.bag_ids?.length ?? 0 > 0) {
    params.bag_ids!.forEach((ids) => {
      query = addQueryParam(query, "bag_ids", ids)
    })
  }

  if (params.order_created_by_storage_ids?.length ?? 0 > 0) {
    params.order_created_by_storage_ids!.forEach((order_created_by_storage_ids) => {
      query = addQueryParam(query, "order_created_by_storage_ids", order_created_by_storage_ids)
    })
  }

  if (params.order_types?.length ?? 0 > 0) {
    params.order_types!.forEach((status) => {
      query = addQueryParam(query, "order_types", status.toString())
    })
  }

  if (params.is_night_delivery) {
    query = addQueryParam(query, "is_night_delivery", "true")
  }

  if (params.statuses?.length ?? 0 > 0) {
    params.statuses!.forEach((status) => {
      query = addQueryParam(query, "statuses", status.toString())
    })
  }

  return query
}
