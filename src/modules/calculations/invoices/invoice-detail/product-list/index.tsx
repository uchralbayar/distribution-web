import { InvoiceDetailResponse } from "../invoice-schema"
import { ProductColumns } from "./product-columns"
import { DataList } from "@/components/data-list"
import React from "react"

interface IProps {
  invoice: InvoiceDetailResponse
  isLoading: boolean
  onChanged: () => void
}

const ProductList: React.FC<IProps> = ({ invoice, isLoading, onChanged }) => {
  const columns = ProductColumns()

  return (
    <DataList
      data={invoice?.products}
      columns={columns}
      isLoading={isLoading}
      searchPlaceholder={"Барааны кодоор хайх..."}
      searchPlaceholderClassName="w-[200px] xl:w-[400px]"
      searchColumnId={"Барааны код"}
      defaultColumnVisibility={{
        "Бараа гаргалтын дугаар": false,
        "Түгээлтийн дугаар": false,
        "Нэгж эзлэхүүн (м3)": false,
        "Тоо хэмжээ": false,
      }}
    />
  )
}

export default ProductList
