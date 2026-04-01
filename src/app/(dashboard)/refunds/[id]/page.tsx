"use client"

import BackButton from "@/components/back-button"
import RefundDetail from "@/features/refunds/components/refund-detail/RefundDetail"
import RefundHeaderButtons from "@/features/refunds/components/refund-detail/refund-header-buttons"
import useGetRefundById from "@/features/refunds/hooks/useGetRefundById"
import { useParams } from "next/navigation"

const RefundDetailPage = () => {
  const params = useParams()
  const { refund, isLoading, error, refetch } = useGetRefundById(params.id.toString())

  return (
    <main>
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="flex items-center justify-between">
          <span className="scroll-m-20 text-2xl font-bold tracking-tight">
            Буцаалтын дэлгэрэнгүй мэдээлэл
          </span>
          <BackButton className="xl:hidden" />
        </div>
        <div className="xl:flex xl:items-center xl:justify-end">
          {refund && <RefundHeaderButtons refund={refund} onChanged={refetch} />}
          <BackButton className="hidden xl:ml-8 xl:flex" />
        </div>
      </div>
      <div className="pb-10 pt-6">
        <RefundDetail refundId={params.id.toString()} />
      </div>
    </main>
  )
}
export default RefundDetailPage
