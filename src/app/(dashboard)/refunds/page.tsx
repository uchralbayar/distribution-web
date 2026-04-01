"use client"

import RefreshButton from "@/components/RefreshButton"
import FilterRefundButton from "@/features/refunds/components/refund-list/FilterRefundButton"
import NewRefundButton from "@/features/refunds/components/refund-list/NewRefundButton"
import RefundDataTable from "@/features/refunds/components/refund-list/Refund-table"
import useGetRefunds from "@/features/refunds/hooks/useGetRefunds"
import { useGetPaginationParam } from "@/hooks/usePaginationParam"

const RefundsPage = () => {
  const { paginationParam, isPaginationLoading } = useGetPaginationParam("refund")
  const { refunds, isLoading, error, refetch } = useGetRefunds()

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="scroll-m-20 text-2xl font-bold tracking-tight">Буцаалтын мэдээлэл</h1>
        <div className="flex items-center space-x-5">
          <NewRefundButton onRefundCreated={() => refetch()} />
          <FilterRefundButton disabled={isLoading} onFilterChanged={() => refetch()} />
          <RefreshButton disabled={isLoading} onRefresh={() => refetch()} />
        </div>
      </div>
      <div className="pb-10 pt-6">
        <RefundDataTable
          isLoading={isLoading || isPaginationLoading}
          error={error}
          refunds={refunds}
          pageIndex={paginationParam?.page ?? 0}
          pageSize={paginationParam?.pageSize ?? 10}
          onRefundChanged={() => refetch()}
        />
      </div>
    </>
  )
}

export default RefundsPage
