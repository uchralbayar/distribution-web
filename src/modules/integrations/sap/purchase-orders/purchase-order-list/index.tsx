import { PurchaseOrderFilterParams } from "../purchase-order-filter/purchase-order-filter-schema"
import { PurchaseOrderColumns } from "./purchase-order-columns"
import { useGetSapPurchaseOrders } from "./useGetSapPurchaseOrders"
import { DataListPro } from "@/components/data-list-pro"
import React from "react"

interface IProps {
  params: PurchaseOrderFilterParams
  filter: React.ReactElement
}

export const PurchaseOrderList: React.FC<IProps> = ({ params, filter }) => {
  const { isLoading, error, data, refetch } = useGetSapPurchaseOrders(params)
  const columns = PurchaseOrderColumns({ onChanged: refetch })

  return (
    <DataListPro
      data={data}
      columns={columns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[filter]}
      defaultColumnVisibility={{
        "Бэлтгэн нийлүүлэгч": false,
      }}
      viewOption={true}
    />
  )
}
