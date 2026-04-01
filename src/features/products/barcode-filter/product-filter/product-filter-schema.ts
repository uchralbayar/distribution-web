import { getQueryString, schema } from "@/lib/filter-params"
import { z } from "zod"

export const ProductBarcodeFilterSchema = schema.extend({})

export type ProductBarcodeFilterParams = z.infer<typeof ProductBarcodeFilterSchema>

export const getProductBarcodeFilterQuery = (params: ProductBarcodeFilterParams, type: "url" | "api") => {
  var query = getQueryString(params, type)

  return query
}
