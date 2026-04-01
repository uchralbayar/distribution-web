import { schema, getQueryString } from "@/lib/filter-params"
import { z } from "zod"

export const CustomerFilterSchema = schema.extend({})

export type CustomerFilterParams = z.infer<typeof CustomerFilterSchema>

export const getCustomerFilterQuery = (params: CustomerFilterParams, type: "url" | "api") => {
  var query = getQueryString(params, type)

  return query
}
