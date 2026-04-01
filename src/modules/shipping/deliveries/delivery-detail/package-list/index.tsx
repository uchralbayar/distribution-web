import { DeliveryDetailResponse } from "../delivery-detail-schema"
import PackageColumns from "./package-columns"
import { DataList } from "@/components/data-list"
import React from "react"

interface IProps {
  delivery: DeliveryDetailResponse
}

const PackageList: React.FC<IProps> = ({ delivery }) => {
  const columns = PackageColumns()
  return (
    <DataList
      data={delivery?.packages}
      columns={columns}
      searchPlaceholder={"Пакежийн дугаараар хайна уу..."}
      searchColumnId={"Пакежийн дугаар"}
    ></DataList>
  )
}

export default PackageList
