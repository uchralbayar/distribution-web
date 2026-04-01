import { ShipmentColumns } from "./shipment-columns"
import { ShipmentResponse } from "./shipment-schema"
import { DataList } from "@/components/data-list"
import React from "react"

interface IProps {
  data: ShipmentResponse[]
}

const ShipmentList: React.FC<IProps> = ({ data }) => {
  return (
    <DataList
      data={data}
      columns={ShipmentColumns}
      searchPlaceholder={"Ачилтын дугаараар хайх..."}
      searchColumnId={"Ачилтын дугаар"}
    />
  )
}

export default ShipmentList
