import { BarcodeSummaryResponse } from "../../types/BarcodeSummaryResponse"
import { columns } from "./columns"
import { BarcodeFilterForm } from "./filters/form"
import { BarcodeFilterParams } from "./filters/schema"
import { DataListPro } from "@/components/data-list-pro"
import { PagedData } from "@/types/paged-data"
import React from "react"

interface IProps {
  data?: PagedData<BarcodeSummaryResponse>
  isLoading: boolean
  error: any
  filterParams: BarcodeFilterParams
  onFilterChanged: (params: BarcodeFilterParams) => void
  onChanged: () => void
}

export const BarcodeList: React.FC<IProps> = ({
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
      facetedFilters={[<BarcodeFilterForm key={0} value={filterParams} onChange={onFilterChanged} />]}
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
