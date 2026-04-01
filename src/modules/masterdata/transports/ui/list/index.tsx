import { TransportSummaryResponse } from "../../data/contracts/TransportSummaryResponse"
import { TransportConstants } from "../constants"
import { TransportColumns } from "./columns"
import { TransportFilterForm } from "./filters/form"
import { TransportFilterParams } from "./filters/schema"
import { DataListPro } from "@/components/data-list-pro"
import { PagedData } from "@/types/paged-data"
import React from "react"

type Props = {
  filterParams: TransportFilterParams
  onFilterParamsChange: (params: TransportFilterParams) => void
  data?: PagedData<TransportSummaryResponse>
  isLoading: boolean
  error: any
}

export function TransportList({ filterParams, onFilterParamsChange, data, isLoading, error }: Props) {
  return (
    <DataListPro
      data={data}
      columns={TransportColumns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[TransportFilterForm({ value: filterParams, onChange: onFilterParamsChange })]}
      defaultColumnVisibility={TransportConstants.ui.defaultColumnVisibility}
    />
  )
}
