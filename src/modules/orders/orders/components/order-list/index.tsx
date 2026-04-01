import { useGetOrders } from "../../hooks/useGetOrders"
import { OrderFilterForm } from "./filters/form"
import { OrderFilterParams } from "./filters/schema"
import OrderColumns from "./order-columns"
import { DataListPro } from "@/components/data-list-pro"
import React from "react"

type Props = {
  params: OrderFilterParams
  onParamsChange: (params: OrderFilterParams) => void
}

export function OrderList({ params, onParamsChange }: Props) {
  const { isLoading, error, data, refetch } = useGetOrders(params)
  const columns = OrderColumns({ onChanged: refetch })

  return (
    <DataListPro
      data={data}
      columns={columns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[<OrderFilterForm key={0} value={params} onChange={onParamsChange} />]}
      defaultColumnVisibility={{
        "Нөөц талбар 1": false,
        "Нөөц талбар 2": false,
        "Нөөц талбар 3": false,
        "External ID": false,
        "Шууд бараа бэлтгэсэн болох эсэх": false,
        "Нийт тоо хэмжээ": false,
        "Нийт барааны тоо": false,
        "Үүсгэсэн огноо": false,
        "Зассан хэрэглэгч": false,
        "Зассан огноо": false,
        isDeleted: false,
        "Устгасан шалтгаан": false,
        "Устгасан хэрэглэгч": false,
        "Устгасан огноо": false,
      }}
      viewOption={true}
    />
  )
}
