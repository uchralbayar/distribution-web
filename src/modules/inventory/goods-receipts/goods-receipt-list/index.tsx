import { GoodsReceiptFilterParams } from "../goods-receipt-filter/goods-receipt-filter-schama"
import GoodsReceiptColumns from "./goods-receipt-columns"
import { useGetGoodsReceipts } from "./useGetGoodsReceipts"
import { DataListPro } from "@/components/data-list-pro"
import React from "react"

interface IProps {
  params: GoodsReceiptFilterParams
  filter: React.ReactElement
}

const GoodsReceiptList: React.FC<IProps> = ({ params, filter }) => {
  const { isLoading, error, data } = useGetGoodsReceipts(params)
  const columns = GoodsReceiptColumns()

  return (
    <DataListPro
      data={data}
      columns={columns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[filter]}
      defaultColumnVisibility={{
        "Үүсгэсэн хэрэглэгч": false,
        "Үүсгэсэн огноо": false,
        "Зассан хэрэглэгч": false,
        "Зассан огноо": false,
        "Хүлээн авсан хэрэглэгч": false,
        "Хүлээн авсан огноо": false,
      }}
      viewOption={true}
    />
  )
}

export default GoodsReceiptList
