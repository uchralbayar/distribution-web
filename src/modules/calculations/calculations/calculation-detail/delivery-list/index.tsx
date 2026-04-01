import { CalculationResponse } from "../calculation-schema"
import { DeliveryColumns } from "./delivery-columns"
import { DataList } from "@/components/data-list"
import React from "react"

interface IProps {
  calculation: CalculationResponse
  onChanged: () => void
}

const DeliveryList: React.FC<IProps> = ({ calculation, onChanged }) => {
  const columns = DeliveryColumns({
    calculation,
    onChanged,
  })
  return (
    <DataList
      data={calculation.deliveries ?? []}
      columns={columns}
      searchPlaceholder={"Дугаараар хайх..."}
      searchColumnId={"Хүргэлтийн дугаар"}
    />
  )
}

export default DeliveryList
