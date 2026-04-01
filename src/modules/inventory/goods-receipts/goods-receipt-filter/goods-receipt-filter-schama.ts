import { schema, addQueryParam, getQueryString } from "@/lib/filter-params"
import { z } from "zod"

export const GoodsReceiptFilterSchema = schema.extend({
  statuses: z.number().array().optional(),
  brand_ids: z.string().array().optional(),
  storage_ids: z.string().array().optional(),
  from_storage_ids: z.string().array().optional(),
  vendor_ids: z.string().array().optional(),
  order_types: z.number().array().optional(),
  movement_types: z.number().array().optional(),
})

export type GoodsReceiptFilterParams = z.infer<typeof GoodsReceiptFilterSchema>

export const getGoodsReceiptFilterQuery = (params: GoodsReceiptFilterParams, type: "url" | "api") => {
  var query = getQueryString(params, type)

  if (params.statuses?.length ?? 0 > 0) {
    params.statuses!.forEach((status) => {
      query = addQueryParam(query, "statuses", status.toString())
    })
  }

  if (params.brand_ids?.length ?? 0 > 0) {
    params.brand_ids!.forEach((brand_ids) => {
      query = addQueryParam(query, "brand_ids", brand_ids)
    })
  }

  if (params.storage_ids?.length ?? 0 > 0) {
    params.storage_ids!.forEach((storage_ids) => {
      query = addQueryParam(query, "storage_ids", storage_ids)
    })
  }

  if (params.from_storage_ids?.length ?? 0 > 0) {
    params.from_storage_ids!.forEach((from_storage_ids) => {
      query = addQueryParam(query, "from_storage_ids", from_storage_ids)
    })
  }

  if (params.vendor_ids?.length ?? 0 > 0) {
    params.vendor_ids!.forEach((ids) => {
      query = addQueryParam(query, "vendor_ids", ids)
    })
  }

  if (params.order_types?.length ?? 0 > 0) {
    params.order_types!.forEach((status) => {
      query = addQueryParam(query, "order_types", status.toString())
    })
  }

  if (params.movement_types?.length ?? 0 > 0) {
    params.movement_types!.forEach((status) => {
      query = addQueryParam(query, "movement_types", status.toString())
    })
  }

  return query
}
