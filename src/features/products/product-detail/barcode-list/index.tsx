import { ProductDetailResponse } from "../product-detail-schema"
import AddProductItemButton from "./add-product-item/add-product-item-button"
import BarcodeColumns from "./barcode-columns"
import { DataList } from "@/components/data-list"
import React from "react"

interface IProps {
  product: ProductDetailResponse
  onChanged: () => void
}

const PackageList: React.FC<IProps> = ({ product, onChanged }) => {
  const columns = BarcodeColumns({ product, onChanged })
  return (
    <DataList
      data={product?.barcodes}
      columns={columns}
      searchPlaceholder={"Нэрээр хайх..."}
      searchColumnId={"Нэр"}
    >
      {<AddProductItemButton product={product} onItemAdded={onChanged} />}
    </DataList>
  )
}

export default PackageList
