"use client"

import { Button } from "@/components/ui/button"
import TransportOrderDetail from "@/features/transport-orders/components/transport-order-list/TransportOrderDetail"
import { Undo2 } from "lucide-react"
import { useParams, useRouter } from "next/navigation"

const TransportOrderDetailPage = () => {
  const params = useParams()
  const router = useRouter()

  return (
    <section className="container my-5">
      <div className="flex justify-between py-5">
        <span className="text-lg font-semibold">Тээврийн хэрэгсэлийн захиалгын дэлгэрэнгүй мэдээлэл</span>
        <div className="flex items-center gap-5">
          <Button variant="outline" onClick={() => router.back()}>
            <Undo2 className="mr-2 h-4 w-4" />
            Буцах
          </Button>
        </div>
      </div>
      <TransportOrderDetail transportOrderId={params.id.toString()} />
    </section>
  )
}
export default TransportOrderDetailPage
