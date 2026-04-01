"use client"

import { Badge } from "@/components/ui/badge"
import DeliveryHeaderInfo from "@/modules/shipping/deliveries/delivery-detail/delivery-header-info"
import { DeliveryHeaderInfoSkeleton } from "@/modules/shipping/deliveries/delivery-detail/delivery-header-info-skeleton"
import MessageButton from "@/modules/shipping/deliveries/delivery-detail/message-button/message-button"
import PackageList from "@/modules/shipping/deliveries/delivery-detail/package-list"
import SendMessageDeliveryButton from "@/modules/shipping/deliveries/delivery-detail/send-message-button/ToReadyPackageButton"
import { useGetDeliveryById } from "@/modules/shipping/deliveries/delivery-detail/useGetDeliveryById"
import { Page } from "@/shared/page"
import { PageBack } from "@/shared/page-back"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageHeader } from "@/shared/page-header"
import { PageTitle } from "@/shared/page-title"
import { useParams } from "next/navigation"
import { Suspense } from "react"

const DeliveryDetailPage = () => {
  const params = useParams()
  const deliveryId = params.id.toString()

  const { data, isLoading, error, refetch } = useGetDeliveryById(deliveryId)

  if (error) {
    throw new Error(error.message)
  }

  return (
    <Suspense>
      <Page>
        <PageHeader>
          <PageBack />
          <PageTitle>Хүргэлтийн дэлгэрэнгүй мэдээлэл</PageTitle>
          <Badge variant={"outline"}>{data?.status.description ?? "Status"}</Badge>
        </PageHeader>
        <PageContent className="flex flex-col gap-4">
          <PageCard
            title="Ерөнхий мэдээлэл"
            description="Хүргэлтийн ерөнхий мэдээлэл."
            actions={[
              <MessageButton
                key={deliveryId}
                deliveryId={deliveryId}
                phones={data?.customerPhones}
                onItemUpdated={refetch}
              />,
              // <SendMessageDeliveryButton
              //   key={deliveryId}
              //   deliveryId={deliveryId}
              //   onDeliveryChanged={refetch}
              // />,
            ]}
          >
            {isLoading ? <DeliveryHeaderInfoSkeleton /> : <DeliveryHeaderInfo data={data!} />}
          </PageCard>
          <PageCard
            title="Пакежийн мэдээлэл"
            description="Тухайн ачилтанд хуваарилагдсан пакежийн мэдээлэл."
          >
            <PackageList delivery={data!} />
          </PageCard>
        </PageContent>
      </Page>
    </Suspense>
  )
}
export default DeliveryDetailPage
