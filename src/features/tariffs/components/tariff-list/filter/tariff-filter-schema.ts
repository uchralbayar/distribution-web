import { schema, addQueryParam, getQueryString } from "@/lib/filter-params"
import { z } from "zod"

export const TariffFilterSchema = schema.extend({
  types: z.string().array().optional(),
  saleTypes: z.string().array().optional(),
  priorities: z.string().array().optional(),
})

export type TariffFilterParams = z.infer<typeof TariffFilterSchema>

export const getTariffFilterQuery = (params: TariffFilterParams, type: "url" | "api") => {
  var query = getQueryString(params, type)

  if (params.types?.length ?? 0 > 0) {
    params.types!.forEach((status) => {
      query = addQueryParam(query, "types", status.toString())
    })
  }

  if (params.saleTypes?.length ?? 0 > 0) {
    params.saleTypes!.forEach((status) => {
      query = addQueryParam(query, "sale_types", status.toString())
    })
  }

  if (params.priorities?.length ?? 0 > 0) {
    params.priorities!.forEach((status) => {
      query = addQueryParam(query, "priorities", status.toString())
    })
  }

  return query
}
