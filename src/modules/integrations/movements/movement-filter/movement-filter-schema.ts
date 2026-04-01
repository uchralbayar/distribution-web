import { schema, addQueryParam, getQueryString } from "@/lib/filter-params"
import { z } from "zod"

export const MovementFilterSchema = schema.extend({
  outcome_storage_ids: z.string().array().optional(),
  income_storage_ids: z.string().array().optional(),
  vendor_ids: z.string().array().optional(),
  outcome_send_statuses: z.number().array().optional(),
  outcome_send_to_sap_statuses: z.number().array().optional(),
  income_send_statuses: z.number().array().optional(),
  income_send_to_sap_statuses: z.number().array().optional(),
  difference_statuses: z.number().array().optional(),
  adjust_outcome_send_statuses: z.number().array().optional(),
  adjust_outcome_send_to_sap_statuses: z.number().array().optional(),
  adjust_income_send_statuses: z.number().array().optional(),
  adjust_income_send_to_sap_statuses: z.number().array().optional(),
})

export type MovementFilterParams = z.infer<typeof MovementFilterSchema>

export const getMovementFilterQuery = (params: MovementFilterParams, type: "url" | "api") => {
  var query = getQueryString(params, type)

  if (params.outcome_storage_ids?.length ?? 0 > 0) {
    params.outcome_storage_ids!.forEach((ids) => {
      query = addQueryParam(query, "outcome_storage_ids", ids)
    })
  }

  if (params.income_storage_ids?.length ?? 0 > 0) {
    params.income_storage_ids!.forEach((ids) => {
      query = addQueryParam(query, "income_storage_ids", ids)
    })
  }

  if (params.vendor_ids?.length ?? 0 > 0) {
    params.vendor_ids!.forEach((ids) => {
      query = addQueryParam(query, "vendor_ids", ids)
    })
  }

  if (params.outcome_send_statuses?.length ?? 0 > 0) {
    params.outcome_send_statuses!.forEach((status) => {
      query = addQueryParam(query, "outcome_send_statuses", status.toString())
    })
  }

  if (params.outcome_send_to_sap_statuses?.length ?? 0 > 0) {
    params.outcome_send_to_sap_statuses!.forEach((status) => {
      query = addQueryParam(query, "outcome_send_to_sap_statuses", status.toString())
    })
  }

  if (params.income_send_statuses?.length ?? 0 > 0) {
    params.income_send_statuses!.forEach((status) => {
      query = addQueryParam(query, "income_send_statuses", status.toString())
    })
  }

  if (params.income_send_to_sap_statuses?.length ?? 0 > 0) {
    params.income_send_to_sap_statuses!.forEach((status) => {
      query = addQueryParam(query, "income_send_to_sap_statuses", status.toString())
    })
  }

  if (params.difference_statuses?.length ?? 0 > 0) {
    params.difference_statuses!.forEach((status) => {
      query = addQueryParam(query, "difference_statuses", status.toString())
    })
  }

  if (params.adjust_outcome_send_statuses?.length ?? 0 > 0) {
    params.adjust_outcome_send_statuses!.forEach((status) => {
      query = addQueryParam(query, "adjust_outcome_send_statuses", status.toString())
    })
  }

  if (params.adjust_outcome_send_to_sap_statuses?.length ?? 0 > 0) {
    params.adjust_outcome_send_to_sap_statuses!.forEach((status) => {
      query = addQueryParam(query, "adjust_outcome_send_to_sap_statuses", status.toString())
    })
  }

  if (params.adjust_income_send_statuses?.length ?? 0 > 0) {
    params.adjust_income_send_statuses!.forEach((status) => {
      query = addQueryParam(query, "adjust_income_send_statuses", status.toString())
    })
  }

  if (params.adjust_income_send_to_sap_statuses?.length ?? 0 > 0) {
    params.adjust_income_send_to_sap_statuses!.forEach((status) => {
      query = addQueryParam(query, "adjust_income_send_to_sap_statuses", status.toString())
    })
  }

  return query
}
