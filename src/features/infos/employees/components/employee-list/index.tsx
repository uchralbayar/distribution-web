import { EmployeeListResponse } from "../../types/employee-list-response"
import EmployeeColumns from "./columns"
import { EmployeeFilterForm } from "./filters/form"
import { EmployeeFilterParams } from "./filters/schema"
import { DataListPro } from "@/components/data-list-pro"
import { PagedData } from "@/types/paged-data"
import React from "react"

interface IProps {
  filterParams: EmployeeFilterParams
  data?: PagedData<EmployeeListResponse>
  isLoading: boolean
  error: any
  onFilterChanged: (params: EmployeeFilterParams) => void
  onDataChanged: () => void
}

const EmployeeList: React.FC<IProps> = ({
  filterParams,
  data,
  isLoading,
  error,
  onFilterChanged,
  onDataChanged,
}) => {
  const columns = EmployeeColumns({ onDataChanged })

  return (
    <DataListPro
      data={data}
      columns={columns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[
        <EmployeeFilterForm key={0} filterParams={filterParams} onChange={onFilterChanged} />,
      ]}
      defaultColumnVisibility={{
        "Үүсгэсэн хэрэглэгч": false,
        "Үүсгэсэн огноо": false,
        "Зассан хэрэглэгч": false,
        "Зассан огноо": false,
      }}
    />
  )
}

export default EmployeeList
