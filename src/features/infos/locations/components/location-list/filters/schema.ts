import { getQueryString, schema } from "@/lib/filter-params"
import { z } from "zod"

export const LocationFilterSchema = schema.extend({})

export type LocationFilterParams = z.infer<typeof LocationFilterSchema>

export const getLocationFilterQuery = (params: LocationFilterParams, type: "url" | "api") => {
  var query = getQueryString(params, type)

  return query
}
