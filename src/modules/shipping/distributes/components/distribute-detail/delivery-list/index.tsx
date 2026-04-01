import { DistributeResponse } from "../distribute-schema"
import { DeliveryColumns } from "./delivery-columns"
import { DataList } from "@/components/data-list"
import React from "react"

interface IProps {
  distribute: DistributeResponse
  onChanged: () => void
}

const DeliveryList: React.FC<IProps> = ({ distribute, onChanged }) => {
  const columns = DeliveryColumns()
  return (
    <DataList
      data={distribute.deliveries ?? []}
      columns={columns}
      searchPlaceholder={"Хүргэлтийн дугаараар хайх..."}
      searchColumnId={"Хүргэлтийн дугаар"}
      defaultColumnVisibility={{
        "Пакежийн тоо": false,
        "Нийт тоо хэмжээ": false,
        "Нийт буцаасан тоо хэмжээ": false,
      }}
    />
  )
}

export default DeliveryList
