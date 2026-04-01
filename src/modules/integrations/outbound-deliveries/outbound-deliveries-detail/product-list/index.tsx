import { OutboundDeliveriesDetailResponse } from "../outbound-deliveries-detail-schema"
import { ProductColumns } from "./product-columns"
import { DataList } from "@/components/data-list"
import React from "react"

interface IProps {
  outboundDeliveries: OutboundDeliveriesDetailResponse
  onChanged: () => void
}

export const ProductList: React.FC<IProps> = ({ outboundDeliveries, onChanged }) => {
  const columns = ProductColumns({ outboundDeliveries, onChanged })
  return (
    <DataList
      data={outboundDeliveries?.lineItems}
      columns={columns}
      searchPlaceholder={"Барааны кодоор хайх..."}
      searchPlaceholderClassName="w-[200px] xl:w-[400px]"
      searchColumnId={"Барааны код"}
      defaultColumnVisibility={{
        "Барааны үзүүлэлт 1": false,
      }}
    ></DataList>
  )
}
