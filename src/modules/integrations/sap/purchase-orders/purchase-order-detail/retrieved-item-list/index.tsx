import { PurchaseOrderDetailResponse } from "../purchase-order-detail-schema"
import { RetrievedItemColumns } from "./retrieved-item-columns"
import { DataList } from "@/components/data-list"
import React from "react"

interface IProps {
  purchaseOrder: PurchaseOrderDetailResponse
}

const SapRetrievedItemList: React.FC<IProps> = ({ purchaseOrder }) => {
  const columns = RetrievedItemColumns()
  return (
    <DataList
      data={purchaseOrder?.retrievedItems}
      columns={columns}
      searchPlaceholder={"Барааны кодоор хайх..."}
      searchPlaceholderClassName="w-[200px] xl:w-[400px]"
      searchColumnId={"Барааны код"}
    ></DataList>
  )
}

export default SapRetrievedItemList
