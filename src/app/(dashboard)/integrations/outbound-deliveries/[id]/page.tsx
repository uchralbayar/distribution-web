"use client"

import { Badge } from "@/components/ui/badge"
import { OutboundDeliveriesHeaderInfo } from "@/modules/integrations/outbound-deliveries/outbound-deliveries-detail/outbound-deliveries-header-info"
import { OutboundDeliveriesHeaderInfoSkeleton } from "@/modules/integrations/outbound-deliveries/outbound-deliveries-detail/outbound-deliveries-header-info-skeleton"
import { ProductList } from "@/modules/integrations/outbound-deliveries/outbound-deliveries-detail/product-list"
import { useGetOutboundDeliveriesById } from "@/modules/integrations/outbound-deliveries/outbound-deliveries-detail/useGetOutboundDeliveriesById"
import { Page } from "@/shared/page"
import { PageBack } from "@/shared/page-back"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageHeader } from "@/shared/page-header"
import { PageTitle } from "@/shared/page-title"
import { useParams } from "next/navigation"
import { Suspense } from "react"

const OutboundDeliveryDetailPage = () => {
  const params = useParams()
  const OutboundDeliveriesId = params.id.toString()
  const { isLoading, error, data, refetch } = useGetOutboundDeliveriesById(OutboundDeliveriesId)

  if (error) {
    throw new Error(error.message)
  }

  return (
    <Suspense>
      <Page>
        <PageHeader>
          <PageBack />
          <PageTitle>Компани хоорондын худалдан авалтын захиалгын дэлгэрэнгүй мэдээлэл</PageTitle>
          <Badge variant={"outline"}>{data?.sendToSap.status.description ?? "Status"}</Badge>
        </PageHeader>
        <PageContent className="flex flex-col gap-4">
          <PageCard
            title="Ерөнхий мэдээлэл"
            description="Компани хоорондын худалдан авалтын захиалгын ерөнхий мэдээлэл."
          >
            {isLoading ? (
              <OutboundDeliveriesHeaderInfoSkeleton />
            ) : (
              <OutboundDeliveriesHeaderInfo data={data!} />
            )}
          </PageCard>
          <PageCard
            title="Барааны мэдээлэл"
            description="Тухайн компани хоорондын худалдан авалтын захиалгын барааны мэдээлэл."
          >
            <ProductList outboundDeliveries={data!} onChanged={refetch} />
          </PageCard>
        </PageContent>
      </Page>
    </Suspense>
  )
}

export default OutboundDeliveryDetailPage
