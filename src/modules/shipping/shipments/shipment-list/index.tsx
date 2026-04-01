import { ShipmentFilterParams } from "../shipment-filter/shipment-filter-schema"
import ShipmentColumns from "./shipment-column"
import { useGetShipments } from "./useGetShipments"
import { DataListPro } from "@/components/data-list-pro"
import React from "react"

interface IProps {
  params: ShipmentFilterParams
  filter: React.ReactElement
}

const ShipmetnList: React.FC<IProps> = ({ params, filter }) => {
  const { isLoading, error, data } = useGetShipments(params)
  const columns = ShipmentColumns()

  return (
    <DataListPro
      data={data}
      columns={columns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[filter]}
      defaultColumnVisibility={{
        "Пакежийн тоо": false,
        "Нийт жин (кг)": false,
        "Нийт эзлэхүүн (м3)": false,
        "Тээврийн хэрэгслийн даац (тн)": false,
        "Тээврийн хэрэгслийн эзлэхүүн (м3)": false,
        "Үүсгэсэн хэрэглэгч": false,
        "Үүсгэсэн огноо": false,
        "Зассан хэрэглэгч": false,
        "Зассан огноо": false,
      }}
      viewOption={true}
    />
  )
}

export default ShipmetnList
