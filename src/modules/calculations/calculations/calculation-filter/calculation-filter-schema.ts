import { schema, addQueryParam, getQueryString } from "@/lib/filter-params"
import { z } from "zod"

export const CalculationFilterSchema = schema.extend({
  statuses: z.number().array().optional(),
})

export type CalculationFilterParams = z.infer<typeof CalculationFilterSchema>

export const getCalculationFilterQuery = (params: CalculationFilterParams, type: "url" | "api") => {
  var query = getQueryString(params, type)

  if (params.statuses?.length ?? 0 > 0) {
    params.statuses!.forEach((status) => {
      query = addQueryParam(query, "statuses", status.toString())
    })
  }

  return query
}
