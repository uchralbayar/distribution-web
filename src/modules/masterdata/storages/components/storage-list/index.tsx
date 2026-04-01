import { StorageSummaryResponse } from "../../types/StorageSummaryResponse"
import { columns } from "./columns"
import { StorageFilterForm } from "./filters/form"
import { StorageFilterParams } from "./filters/schema"
import { DataListPro } from "@/components/data-list-pro"
import { PagedData } from "@/types/paged-data"
import React from "react"

interface IProps {
  filterParams: StorageFilterParams
  data?: PagedData<StorageSummaryResponse>
  isLoading: boolean
  error: any
  onFilterChanged: (params: StorageFilterParams) => void
  onChanged: () => void
}

export const StorageList: React.FC<IProps> = ({
  filterParams,
  data,
  isLoading,
  error,
  onFilterChanged,
  onChanged,
}) => {
  return (
    <DataListPro
      data={data}
      columns={columns({ onChanged })}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[<StorageFilterForm key={0} value={filterParams} onChange={onFilterChanged} />]}
      defaultColumnVisibility={{
        "Нөөц талбар 1": false,
        "Нөөц талбар 2": false,
        "Нөөц талбар 3": false,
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
