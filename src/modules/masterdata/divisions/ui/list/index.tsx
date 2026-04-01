import { DivisionSummaryResponse } from "../../data/contracts/DivisionSummaryResponse"
import { DivisionConstants } from "../constants"
import { DivisionColumns } from "./columns"
import { DivisionFilterForm } from "./filters/form"
import { DivisionFilterParams } from "./filters/schema"
import { DataListPro } from "@/components/data-list-pro"
import { PagedData } from "@/types/paged-data"
import React from "react"

type Props = {
  filterParams: DivisionFilterParams
  onFilterParamsChange: (params: DivisionFilterParams) => void
  data?: PagedData<DivisionSummaryResponse>
  isLoading: boolean
  error: any
}

export function DivisionList({ filterParams, onFilterParamsChange, data, isLoading, error }: Props) {
  return (
    <DataListPro
      data={data}
      columns={DivisionColumns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[DivisionFilterForm({ value: filterParams, onChange: onFilterParamsChange })]}
      defaultColumnVisibility={DivisionConstants.ui.defaultColumnVisibility}
    />
  )
}
