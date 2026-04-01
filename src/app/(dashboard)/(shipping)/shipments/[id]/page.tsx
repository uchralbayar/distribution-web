"use client"

import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import PackageList from "@/modules/shipping/shipments/shipment-detail/package-list"
import { ShipmentFillingProgress } from "@/modules/shipping/shipments/shipment-detail/shipment-filling-progress"
import ShipmentHeaderInfo from "@/modules/shipping/shipments/shipment-detail/shipment-header-info"
import { ShipmentHeaderInfoSkeleton } from "@/modules/shipping/shipments/shipment-detail/shipment-header-info-skeleton"
import { useGetShipmentById } from "@/modules/shipping/shipments/shipment-detail/useGetShipmentById"
import { Page } from "@/shared/page"
import { PageBack } from "@/shared/page-back"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageHeader } from "@/shared/page-header"
import { PageTitle } from "@/shared/page-title"
import { useParams } from "next/navigation"
import { Suspense } from "react"

const ShipmentDetailPage = () => {
  const params = useParams()
  const shipmentId = params.id.toString()

  const { data, isLoading, error } = useGetShipmentById(shipmentId)

  if (error) {
    throw new Error(error.message)
  }

  return (
    <Suspense>
      <Page>
        <PageHeader>
          <PageBack />
          <PageTitle>Ачилтын дэлгэрэнгүй мэдээлэл</PageTitle>
          <Badge variant={"outline"}>{data?.status.description ?? "Status"}</Badge>
        </PageHeader>
        <PageContent className="flex flex-col gap-4">
          <PageCard title="Ерөнхий мэдээлэл" description="Ачилтын ерөнхий мэдээлэл.">
            {isLoading ? <ShipmentHeaderInfoSkeleton /> : <ShipmentHeaderInfo data={data!} />}
          </PageCard>
          <Card>
            <ShipmentFillingProgress
              isLoading={isLoading}
              totalTonnage={data?.transportTonnage ?? 0}
              totalVolume={data?.transportVolume ?? 0}
              totalRealTonnage={data?.totalRealTonnage ?? 0}
              totalRealVolume={data?.totalRealVolume ?? 0}
            />
          </Card>
          <PageCard
            title="Пакежийн мэдээлэл"
            description="Тухайн ачилтанд хуваарилагдсан пакежийн мэдээлэл."
          >
            <PackageList shipment={data!} />
          </PageCard>
        </PageContent>
      </Page>
    </Suspense>
  )
}
export default ShipmentDetailPage
