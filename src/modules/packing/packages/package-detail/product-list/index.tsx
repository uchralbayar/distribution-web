import { PackageResponse } from "../package-scheme"
import { ProductColumns } from "./product-columns"
import { DataList } from "@/components/data-list"
import React from "react"

interface IProps {
  packages: PackageResponse
  onChanged: () => void
}

const ProductList: React.FC<IProps> = ({ packages, onChanged }) => {
  const columns = ProductColumns({
    packages,
    onChanged,
  })
  return (
    <DataList
      data={packages?.lineItems}
      columns={columns}
      searchPlaceholder={"Барааны кодоор хайх..."}
      searchColumnId={"Барааны код"}
      defaultColumnVisibility={{
        "Нэгж жин (кг)": false,
        "Нэгж эзлэхүүн (м3)": false,
        "Нийт жин (кг)": false,
        "Нийт эзлэхүүн (м3)": false,
        "Тохируулсан эзлэхүүн (м3)": false,
        "Барааны үзүүлэлт 1": false,
      }}
    ></DataList>
  )
}

export default ProductList
