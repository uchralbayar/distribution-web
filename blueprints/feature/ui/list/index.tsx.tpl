import { __Entity__SummaryResponse } from "../../data/contracts/__Entity__SummaryResponse"
import { __Entity__Columns } from "./columns"
import { __Entity__FilterForm } from "./filters/form"
import { __Entity__FilterParams } from "./filters/schema"
import { __Entity__Constants } from "../constants"
import { DataListPro } from "@/components/data-list-pro"
import { PagedData } from "@/types/paged-data"
import React from "react"

type Props = {
  filterParams: __Entity__FilterParams
  onFilterParamsChange: (params: __Entity__FilterParams) => void
  data?: PagedData<__Entity__SummaryResponse>
  isLoading: boolean
  error: any
}

export function __Entity__List({ filterParams, onFilterParamsChange, data, isLoading, error }: Props) {
  return (
    <DataListPro
      data={data}
      columns={__Entity__Columns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[__Entity__FilterForm({ value: filterParams, onChange: onFilterParamsChange })]}
      defaultColumnVisibility={__Entity__Constants.ui.defaultColumnVisibility}
    />
  )
}

