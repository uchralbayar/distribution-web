import { TransportModelSummaryResponse } from "../../types/TransportModelSummeryResponse"
import { columns } from "./columns"
import { TransportModelFilterForm } from "./filters/form"
import { TransportModelFilterParams } from "./filters/schema"
import { DataListPro } from "@/components/data-list-pro"
import { PagedData } from "@/types/paged-data"
import React from "react"

interface IProps {
  filterParams: TransportModelFilterParams
  data?: PagedData<TransportModelSummaryResponse>
  isLoading: boolean
  error: any
  onFilterChanged: (params: TransportModelFilterParams) => void
  onChanged: () => void
}

export const CompanyList: React.FC<IProps> = ({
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
      facetedFilters={[
        <TransportModelFilterForm key={0} value={filterParams} onChange={onFilterChanged} />,
      ]}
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
