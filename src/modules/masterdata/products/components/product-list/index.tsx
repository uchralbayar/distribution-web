import { ProductSummaryResponse } from "../../types/ProductSummaryResponse"
import { columns } from "./columns"
import { ProductFilterForm } from "./filters/form"
import { ProductFilterParams } from "./filters/schema"
import { DataListPro } from "@/components/data-list-pro"
import { PagedData } from "@/types/paged-data"
import React from "react"

interface IProps {
  data?: PagedData<ProductSummaryResponse>
  isLoading: boolean
  error: any
  filterParams: ProductFilterParams
  onFilterChanged: (params: ProductFilterParams) => void
  onChanged: () => void
}

export const ProductList: React.FC<IProps> = ({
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
      facetedFilters={[<ProductFilterForm key={0} value={filterParams} onChange={onFilterChanged} />]}
      defaultColumnVisibility={{
        "Жин (кг)": false,
        "Эзлэхүүн (м3)": false,
        "Хайрцаг дахь тоо": false,
        "Үзүүлэлт 1": false,
        "Интеграц үүсгэсэн эсэх": false,
        "Үүсгэсэн хэрэглэгч": false,
        "Үүсгэсэн огноо": false,
        "Зассан хэрэглэгч": false,
        "Зассан огноо": false,
        isDeleted: false,
        "Устгасан хэрэглэгч": false,
        "Устгасан огноо": false,
      }}
      viewOption={true}
    />
  )
}
