import { ShipmentDetailResponse } from "../shipment-detail-schema"
import { PackageColumns } from "./package-columns"
import { DataList } from "@/components/data-list"
import React from "react"

interface IProps {
  shipment: ShipmentDetailResponse
}

const PackageList: React.FC<IProps> = ({ shipment }) => {
  const columns = PackageColumns()
  return (
    <DataList
      data={shipment?.packages}
      columns={columns}
      searchPlaceholder={"Пакежийн кодоор хайх..."}
      searchColumnId={"Пакежийн код"}
    ></DataList>
  )
}

export default PackageList
