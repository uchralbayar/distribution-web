import { BrandListResponse } from "../../types/brand-list-response"
import CustomerColumns from "./columns"
import { BrandFilterForm } from "./filters/form"
import { BrandFilterParams } from "./filters/schema"
import RefreshButton from "@/components/RefreshButton"
import { DataListPro } from "@/components/data-list-pro"
import { PagedData } from "@/types/paged-data"
import React from "react"

interface IProps {
  filterParams: BrandFilterParams
  data?: PagedData<BrandListResponse>
  isLoading: boolean
  error: any
  onFilterChanged: (params: BrandFilterParams) => void
  onDataChanged: () => void
}

const BrandList: React.FC<IProps> = ({
  filterParams,
  data,
  isLoading,
  error,
  onFilterChanged,
  onDataChanged,
}) => {
  const columns = CustomerColumns({ onChanged: onDataChanged })

  return (
    <DataListPro
      data={data}
      columns={columns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[<BrandFilterForm key={0} filterParams={filterParams} onChange={onFilterChanged} />]}
      defaultColumnVisibility={{
        "Үүсгэсэн хэрэглэгч": false,
        "Үүсгэсэн огноо": false,
        "Зассан хэрэглэгч": false,
        "Зассан огноо": false,
      }}
    >
      <div className="flex items-center space-x-5">
        <RefreshButton disabled={isLoading} onRefresh={() => onDataChanged()} />
      </div>
    </DataListPro>
  )
}

export default BrandList
