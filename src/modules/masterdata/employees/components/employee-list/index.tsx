import { EmployeeSummaryResponse } from "../../types/EmployeeSummaryResponse"
import { columns } from "./columns"
import { EmployeeFilterForm } from "./filters/form"
import { EmployeeFilterParams } from "./filters/schema"
import { DataListPro } from "@/components/data-list-pro"
import { PagedData } from "@/types/paged-data"
import React from "react"

interface IProps {
  data?: PagedData<EmployeeSummaryResponse>
  isLoading: boolean
  error: any
  filterParams: EmployeeFilterParams
  onFilterChanged: (params: EmployeeFilterParams) => void
  onChanged: () => void
}

export const EmployeeList: React.FC<IProps> = ({
  data,
  isLoading,
  error,
  filterParams,
  onFilterChanged,
  onChanged,
}) => {
  return (
    <DataListPro
      data={data}
      columns={columns({ onChanged })}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[<EmployeeFilterForm key={0} value={filterParams} onChange={onFilterChanged} />]}
      defaultColumnVisibility={{
        Харилцагч: false,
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
