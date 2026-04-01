import { UserSummaryResponse } from "../../data/contracts/UserSummaryResponse"
import { UserConstants } from "../constants"
import { UserColumns } from "./columns"
import { UserFilterForm } from "./filters/form"
import { UserFilterParams } from "./filters/schema"
import { DataListPro } from "@/components/data-list-pro"
import { PagedData } from "@/types/paged-data"
import React from "react"

type Props = {
  filterParams: UserFilterParams
  onFilterParamsChange: (params: UserFilterParams) => void
  data?: PagedData<UserSummaryResponse>
  isLoading: boolean
  error: any
}

export function UserList({ filterParams, onFilterParamsChange, data, isLoading, error }: Props) {
  return (
    <DataListPro
      data={data}
      columns={UserColumns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[UserFilterForm({ value: filterParams, onChange: onFilterParamsChange })]}
      defaultColumnVisibility={UserConstants.ui.defaultColumnVisibility}
    />
  )
}
