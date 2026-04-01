import { SaleOrderFilterParams } from "../sale-order-filter/sale-order-filter-schema"
import { SapSaleOrderColumns } from "./sale-order-columns"
import { useGetSapSaleOrders } from "./useGetSapSaleOrders"
import { DataListPro } from "@/components/data-list-pro"
import React from "react"

interface IProps {
  params: SaleOrderFilterParams
  filter: React.ReactElement
}

export const SapSaleOrderList: React.FC<IProps> = ({ params, filter }) => {
  const { isLoading, error, data, refetch } = useGetSapSaleOrders(params)
  const columns = SapSaleOrderColumns({ onChanged: refetch })

  return (
    <DataListPro
      data={data}
      columns={columns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[filter]}
      defaultColumnVisibility={{
        "Бэлтгэн нийлүүлэгч": false,
        "Захиалгын үүсгэсэн байршил": false,
        "Илгээхэд гарсан алдаа": false,
      }}
      viewOption={true}
    />
  )
}
