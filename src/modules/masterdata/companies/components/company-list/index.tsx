import { CompanySummaryResponse } from "../../types/CompanySummaryResponse"
import { columns } from "./columns"
import { CompanyFilterForm } from "./filters/form"
import { CompanyFilterParams } from "./filters/schema"
import { DataListPro } from "@/components/data-list-pro"
import { PagedData } from "@/types/paged-data"
import React from "react"

interface IProps {
  filterParams: CompanyFilterParams
  data?: PagedData<CompanySummaryResponse>
  isLoading: boolean
  error: any
  onFilterChange: (params: CompanyFilterParams) => void
}

export const CompanyList: React.FC<IProps> = ({ filterParams, data, isLoading, error, onFilterChange }) => {
  return (
    <DataListPro
      data={data}
      columns={columns()}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[<CompanyFilterForm key={0} value={filterParams} onChange={onFilterChange} />]}
      defaultColumnVisibility={{
        "Үүсгэсэн хэрэглэгч": false,
        "Үүсгэсэн огноо": false,
        "Зассан хэрэглэгч": false,
        "Зассан огноо": false,
        isDeleted: false,
        "Устгасан хэрэглэгч": false,
        "Устгасан огноо": false,
      }}
    />
  )
}
