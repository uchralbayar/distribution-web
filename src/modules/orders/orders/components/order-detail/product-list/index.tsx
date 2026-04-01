import { OrderResponse } from "../order-schema"
import ChangeWarehouseToSelectedItemsButton from "./change-warehouse-to-selected-items/change-warehouse-to-selected-items-button"
import { ProductColumns } from "./product-columns"
import { DataList } from "@/components/data-list"
import React, { useState } from "react"

interface IProps {
  order: OrderResponse
  onChanged: () => void
}

const ProductList: React.FC<IProps> = ({ order, onChanged }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const columns = ProductColumns({
    order,
    onChanged,
  })

  return (
    <DataList
      data={order?.lineItems}
      columns={columns}
      searchPlaceholder={"Барааны кодоор хайх..."}
      searchPlaceholderClassName="w-[200px] xl:w-[400px]"
      searchColumnId={"Барааны код"}
      selectedItem={(ids: string[]) => setSelectedIds(ids)}
      defaultColumnVisibility={{
        "Барааны үзүүлэлт 1": false,
      }}
    >
      {order?.status.id < 2 && (
        <ChangeWarehouseToSelectedItemsButton
          order={order}
          selectedIds={selectedIds}
          onDataChanged={() => {
            onChanged()
          }}
        />
      )}
    </DataList>
  )
}

export default ProductList
