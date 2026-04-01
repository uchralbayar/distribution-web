import { CustomerSummaryResponse } from "../../types/CustomerSummaryResponse"
import { columns } from "./columns"
import { CustomerFilterForm } from "./filters/form"
import { CustomerFilterParams } from "./filters/schema"
import { DataListPro } from "@/components/data-list-pro"
import { PagedData } from "@/types/paged-data"
import React from "react"

interface IProps {
  data?: PagedData<CustomerSummaryResponse>
  isLoading: boolean
  error: any
  filterParams: CustomerFilterParams
  onFilterChanged: (params: CustomerFilterParams) => void
}

export const CustomerList: React.FC<IProps> = ({
  data,
  isLoading,
  error,
  filterParams,
  onFilterChanged,
}) => {
  return (
    <DataListPro
      data={data}
      columns={columns()}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[<CustomerFilterForm key={0} value={filterParams} onChange={onFilterChanged} />]}
      defaultColumnVisibility={{
        Овог: false,
        "Регистрийн дугаар": false,
        Утас: false,
        Хаяг: false,
        Бүсчлэл: false,
        Уртраг: false,
        Өргөрөг: false,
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
