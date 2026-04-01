import { GoodsReceiptDetailResponse } from "../goods-receipt-detail-schema"
import { LineItemColumns } from "./line-item-columns"
import { DataList } from "@/components/data-list"
import React from "react"

interface IProps {
  goodsReceipt: GoodsReceiptDetailResponse
}

export const LineItemList: React.FC<IProps> = ({ goodsReceipt }) => {
  const columns = LineItemColumns()
  return (
    <DataList
      data={goodsReceipt?.lineItems}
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
