import { GoodsIssueSummaryResponse } from "../../data/contracts/GoodsIssueSummaryResponse"
import { GoodsIssueConstants } from "../constants"
import { GoodsIssueColumns } from "./columns"
import { GoodsIssueFilterForm } from "./filters/form"
import { GoodsIssueFilterParams } from "./filters/schema"
import { DataListPro } from "@/components/data-list-pro"
import { PagedData } from "@/types/paged-data"
import React from "react"

type Props = {
  filterParams: GoodsIssueFilterParams
  onFilterParamsChange: (params: GoodsIssueFilterParams) => void
  data?: PagedData<GoodsIssueSummaryResponse>
  isLoading: boolean
  error: any
}

export function GoodsIssueList({ filterParams, onFilterParamsChange, data, isLoading, error }: Props) {
  return (
    <DataListPro
      data={data}
      columns={GoodsIssueColumns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[GoodsIssueFilterForm({ value: filterParams, onChange: onFilterParamsChange })]}
      defaultColumnVisibility={GoodsIssueConstants.ui.defaultColumnVisibility}
      viewOption={true}
    />
  )
}
