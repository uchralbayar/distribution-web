import { OrderSummaryResponse } from "../../data/contracts/OrderSummaryResponse"
import { OrderConstants } from "../constants"
import { OrderColumns } from "./columns"
import { OrderFilterForm } from "./filters/form"
import { OrderFilterParams } from "./filters/schema"
import { DataListPro } from "@/components/data-list-pro"
import { PagedData } from "@/types/paged-data"
import React from "react"

type Props = {
  filterParams: OrderFilterParams
  onFilterParamsChange: (params: OrderFilterParams) => void
  data?: PagedData<OrderSummaryResponse>
  isLoading: boolean
  error: any
}

export function OrderList({ filterParams, onFilterParamsChange, data, isLoading, error }: Props) {
  return (
    <DataListPro
      data={data}
      columns={OrderColumns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[OrderFilterForm({ value: filterParams, onChange: onFilterParamsChange })]}
      defaultColumnVisibility={OrderConstants.ui.defaultColumnVisibility}
      viewOption={true}
    />
  )
}
