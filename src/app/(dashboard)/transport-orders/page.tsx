"use client"

import RefreshButton from "@/components/RefreshButton"
import FilterTransportOrderButton from "@/features/transport-orders/components/transport-order-list/FilterTransportOrderButton"
import NewTransportOrderButton from "@/features/transport-orders/components/transport-order-list/NewTransportOrderButton"
import TransportOrderListTable from "@/features/transport-orders/components/transport-order-list/TransportOrderListTable"
import useGetTransportOrders from "@/features/transport-orders/hooks/useGetTransportOrders"
import { pagination_param_storage_key } from "@/features/transport-orders/local-storage"
import Pagination from "@/features/transport-orders/pagination"

const TransportOrdersPage = () => {
  const { pagedTransportOrders, isLoading, error, refetch } = useGetTransportOrders()

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="scroll-m-20 text-2xl font-bold tracking-tight">
          Тээврийн хэрэгслийн захиалгын мэдээлэл
        </h1>
        <div className="flex items-center space-x-5">
          <NewTransportOrderButton onOrderCreated={() => refetch()} />
          <FilterTransportOrderButton disabled={isLoading} onFilterChanged={() => refetch()} />
          <RefreshButton disabled={isLoading} onRefresh={() => refetch()} />
        </div>
      </div>
      <div className="pb-10 pt-6">
        <TransportOrderListTable
          isLoading={isLoading}
          error={error}
          pagedTransportOrders={pagedTransportOrders}
          onTransportOrderChanged={() => refetch()}
        />
        <div className="mt-3 flex justify-end">
          <Pagination
            id={pagination_param_storage_key}
            page={pagedTransportOrders?.page ?? 0}
            pageSize={pagedTransportOrders?.pageSize ?? 0}
            pageCount={pagedTransportOrders?.pageCount ?? 0}
            totalCount={pagedTransportOrders?.totalCount ?? 0}
            hasPreviousPage={pagedTransportOrders?.hasPreviousPage ?? false}
            hasNextPage={pagedTransportOrders?.hasNextPage ?? false}
            onChanged={() => refetch()}
          />
        </div>
      </div>
    </>
  )
}

export default TransportOrdersPage
