import { DeliveryFilterParams } from "../delivery-filter/delivery-filter-schema"
import DistributeColumns from "./delivery-columns"
import { useGetDeliveries } from "./useGetDeliveries"
import { DataListPro } from "@/components/data-list-pro"
import React from "react"

interface IProps {
  params: DeliveryFilterParams
  filter: React.ReactElement
}

const DeliveryList: React.FC<IProps> = ({ params, filter }) => {
  const { isLoading, error, data } = useGetDeliveries(params)
  const columns = DistributeColumns()

  return (
    <DataListPro
      data={data}
      columns={columns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[filter]}
      defaultColumnVisibility={{
        "Харилцагчийн утас": false,
        "Харилцагчийн хаяг": false,
        "Пакежийн тоо": false,
        "Нийт тоо хэмжээ": false,
        "Нийт буцаасан тоо хэмжээ": false,
        "Мессежийн төлөв": false,
        "Мессеж илгээсэн огноо": false,
        "Үүсгэсэн хэрэглэгч": false,
        "Үүсгэсэн огноо": false,
        "Зассан хэрэглэгч": false,
        "Зассан огноо": false,
      }}
      viewOption={true}
    />
  )
}

export default DeliveryList
