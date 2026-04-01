import { addQueryParam, getQueryString, schema } from "@/lib/filter-params"
import { z } from "zod"

export const PackageFilterSchema = schema.extend({
  statuses: z.number().array().optional(),
  from_storage_ids: z.string().array().optional(),
  region_ids: z.string().array().optional(),
  aimag_ids: z.string().array().optional(),
  soum_ids: z.string().array().optional(),
  bag_ids: z.string().array().optional(),
})

export type PackageFilterParams = z.infer<typeof PackageFilterSchema>

export const getPackageFilterQuery = (params: PackageFilterParams, type: "url" | "api") => {
  var query = getQueryString(params, type)

  if (params.statuses?.length ?? 0 > 0) {
    params.statuses!.forEach((status) => {
      query = addQueryParam(query, "statuses", status.toString())
    })
  }

  if (params.from_storage_ids?.length ?? 0 > 0) {
    params.from_storage_ids!.forEach((from_storage_ids) => {
      query = addQueryParam(query, "from_storage_ids", from_storage_ids)
    })
  }

  if (params.region_ids?.length ?? 0 > 0) {
    params.region_ids!.forEach((region_ids) => {
      query = addQueryParam(query, "region_ids", region_ids)
    })
  }

  if (params.aimag_ids?.length ?? 0 > 0) {
    params.aimag_ids!.forEach((aimag_ids) => {
      query = addQueryParam(query, "aimag_ids", aimag_ids)
    })
  }

  if (params.soum_ids?.length ?? 0 > 0) {
    params.soum_ids!.forEach((soum_ids) => {
      query = addQueryParam(query, "soum_ids", soum_ids)
    })
  }

  if (params.bag_ids?.length ?? 0 > 0) {
    params.bag_ids!.forEach((bag_ids) => {
      query = addQueryParam(query, "bag_ids", bag_ids)
    })
  }

  return query
}
