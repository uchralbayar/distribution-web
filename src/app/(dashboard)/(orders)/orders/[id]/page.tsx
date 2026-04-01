"use client"

import { StateChangeLogButton } from "@/components/state-change-logs/state-change-log-button"
import { Badge } from "@/components/ui/badge"
import { OrderHeaderButtons } from "@/modules/orders/orders/components/order-detail/header-buttons"
import OrderHeaderInfo from "@/modules/orders/orders/components/order-detail/order-header-info"
import { OrderHeaderInfoSkeleton } from "@/modules/orders/orders/components/order-detail/order-header-info-skeleton"
import ProductList from "@/modules/orders/orders/components/order-detail/product-list"
import AddOrderItemButton from "@/modules/orders/orders/components/order-detail/product-list/add-order-item/add-order-item-button"
import { AddOrderItemsFromFileButton } from "@/modules/orders/orders/components/order-detail/product-list/add-order-items-from-file/add-order-items-from-file-button"
import { ClearOrderItemsButton } from "@/modules/orders/orders/components/order-detail/product-list/clear-order-items/clear-order-items-button"
import { useGetOrderById } from "@/modules/orders/orders/hooks/useGetOrderById"
import { LinkedEditButton } from "@/shared/buttons/linked-edit-button"
import { Page } from "@/shared/page"
import { PageBack } from "@/shared/page-back"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageHeader } from "@/shared/page-header"
import { PageTitle } from "@/shared/page-title"
import { useParams } from "next/navigation"
import { Suspense } from "react"

const OrderDetailPage = () => {
  const params = useParams()
  const orderId = params.id.toString()
  const { data, isLoading, error, refetch } = useGetOrderById(orderId)

  if (error) {
    throw new Error(error.message)
  }

  return (
    <Suspense>
      <Page>
        <PageHeader>
          <PageBack />
          <PageTitle>Захиалгын дэлгэрэнгүй мэдээлэл</PageTitle>
          <Badge variant={"outline"}>{data?.status.description ?? "Status"}</Badge>
          {data && (
            <StateChangeLogButton
              key={data.id}
              title="Захиалгын төлвийн түүх"
              description="Энд захиалгын төвлийн мэдээлэл хэрхэн өөрчлөгдсөн түүхийг харуулна."
              data={data.statusChanges}
            />
          )}
        </PageHeader>
        <PageContent className="flex flex-col gap-4">
          <PageCard
            title="Ерөнхий мэдээлэл"
            description="Захиалгын ерөнхий мэдээлэл."
            actions={[
              data && <OrderHeaderButtons key={data.id} order={data} onChange={refetch} />,
              data?.status.id == 0 && <LinkedEditButton href={`/orders/${orderId}/edit`} />,
            ]}
          >
            {isLoading ? <OrderHeaderInfoSkeleton /> : <OrderHeaderInfo data={data!} />}
          </PageCard>
          <PageCard
            title="Барааны мэдээлэл"
            description="Тухайн захиалгад хуваарилагдсан барааны мэдээлэл."
            actions={[
              data && <AddOrderItemButton key={0} order={data} isLoading={isLoading} />,
              data && <AddOrderItemsFromFileButton key={1} order={data} onCreated={refetch} />,
              data && <ClearOrderItemsButton key={2} order={data} onCleared={refetch} />,
            ]}
          >
            <ProductList order={data!} onChanged={refetch} />
          </PageCard>
        </PageContent>
      </Page>
    </Suspense>
  )
}
export default OrderDetailPage
