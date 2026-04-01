import { PurchaseOrderDetailResponse } from "../purchase-order-detail-schema"
import { ProductColumns } from "./product-columns"
import { DataList } from "@/components/data-list"
import React from "react"

interface IProps {
  purchaseOrder: PurchaseOrderDetailResponse
}

const SapProductList: React.FC<IProps> = ({ purchaseOrder }) => {
  const columns = ProductColumns()
  return (
    <DataList
      data={purchaseOrder?.lineItems}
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

export default SapProductList
