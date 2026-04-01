import { SaleOrderDetailResponse } from "../sale-order-detail-schema"
import { ProductColumns } from "./product-columns"
import { DataList } from "@/components/data-list"
import React from "react"

interface IProps {
  saleOrder: SaleOrderDetailResponse
}

export const SapProductList: React.FC<IProps> = ({ saleOrder }) => {
  const columns = ProductColumns()
  return (
    <DataList
      data={saleOrder?.lineItems}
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
