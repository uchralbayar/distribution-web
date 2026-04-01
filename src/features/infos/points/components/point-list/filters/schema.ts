import { getQueryString, schema } from "@/lib/filter-params"
import { z } from "zod"

export const PointFilterSchema = schema.extend({})

export type PointFilterParams = z.infer<typeof PointFilterSchema>

export const getPointFilterQuery = (params: PointFilterParams, type: "url" | "api") => {
  var query = getQueryString(params, type)

  return query
}
