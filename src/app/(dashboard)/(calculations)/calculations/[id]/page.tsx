"use client"

import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import CalculationHeaderInfo from "@/modules/calculations/calculations/calculation-detail/calculation-header-info"
import { CalculationHeaderInfoSkeleton } from "@/modules/calculations/calculations/calculation-detail/calculation-header-info-skeleton"
import DeliveryList from "@/modules/calculations/calculations/calculation-detail/delivery-list"
import DistributeList from "@/modules/calculations/calculations/calculation-detail/distribute-list"
import InvoiceList from "@/modules/calculations/calculations/calculation-detail/invoice-list"
import PackageList from "@/modules/calculations/calculations/calculation-detail/package-list"
import ShipmentList from "@/modules/calculations/calculations/calculation-detail/shipment-list"
import { useGetCalculationById } from "@/modules/calculations/calculations/calculation-detail/useGetCalculationById"
import CalculationHeaderButtons from "@/modules/calculations/calculations/calculation-header-buttons"
import { LinkedEditButton } from "@/shared/buttons/linked-edit-button"
import { Page } from "@/shared/page"
import { PageBack } from "@/shared/page-back"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageHeader } from "@/shared/page-header"
import { PageTitle } from "@/shared/page-title"
import { useParams } from "next/navigation"
import { Suspense } from "react"

const ShippingCalculationDetailPage = () => {
  const params = useParams()
  const shippingCalculationId = params.id.toString()
  const { isLoading, error, data, refetch } = useGetCalculationById(shippingCalculationId)

  if (error) {
    throw new Error(error.message)
  }

  return (
    <Suspense>
      <Page>
        <PageHeader>
          <PageBack />
          <PageTitle>Тээврийн тооцооны дэлгэрэнгүй мэдээлэл</PageTitle>
          <Badge variant={"outline"}>{data?.status.description ?? "Status"}</Badge>
        </PageHeader>
        <PageContent className="flex flex-col gap-4">
          <PageCard
            title="Ерөнхий мэдээлэл"
            description="Тээврийн тооцооны ерөнхий мэдээлэл."
            actions={[
              data && <CalculationHeaderButtons key={data.id} calculation={data} onChanged={refetch} />,
              data?.status.id == 0 && (
                <LinkedEditButton href={`/calculations/${shippingCalculationId}/edit`} key={2} />
              ),
            ]}
          >
            {isLoading ? <CalculationHeaderInfoSkeleton /> : <CalculationHeaderInfo data={data!} />}
          </PageCard>
          <Tabs defaultValue="distributes" className="space-y-2">
            <div className="flex flex-row items-center justify-between">
              <TabsList>
                <TabsTrigger value="distributes">Түгээлт ({data?.distributes?.length ?? 0})</TabsTrigger>
                <TabsTrigger value="shipment">Ачилт ({data?.shipments?.length ?? 0})</TabsTrigger>
                <TabsTrigger value="deliveries">Хүргэлт ({data?.deliveries?.length ?? 0})</TabsTrigger>
                <TabsTrigger value="packages">Пакеж ({data?.packages.length ?? 0})</TabsTrigger>
                <TabsTrigger value="invoices">Нэхэмжлэх ({data?.invoices.length ?? 0})</TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="distributes">
              <PageCard
                title="Түгээлтийн мэдээлэл"
                description="Тухайн тээврийн тооцоонд хуваарилагдсан түгээлтийн мэдээлэл."
              >
                <DistributeList calculation={data!} onChanged={refetch} />
              </PageCard>
            </TabsContent>
            <TabsContent value="shipment">
              <PageCard
                title="Ачилтыг мэдээлэл"
                description="Тухайн тээврийн тооцоонд хуваарилагдсан ажилтын мэдээлэл."
              >
                <ShipmentList data={data?.shipments ?? []} />
              </PageCard>
            </TabsContent>
            <TabsContent value="packages">
              <PageCard
                title="Пакежийн мэдээлэл"
                description="Тухайн түгээлтэд хуваарилагдсан пакежийн мэдээлэл."
              >
                <PackageList calculation={data!} onAddedOrRemoved={refetch} />
              </PageCard>
            </TabsContent>
            <TabsContent value="deliveries">
              <PageCard
                title="Хүргэлтийн мэдээлэл"
                description="Тухайн түгээлтэд хуваарилагдсан пакежийг хүргэх, хүргэлтийн мэдээлэл."
              >
                <DeliveryList calculation={data!} onChanged={refetch} />
              </PageCard>
            </TabsContent>
            <TabsContent value="invoices">
              <PageCard
                title="Нэхэмжлэхийн мэдээлэл"
                description="Тухайн тээврийн тооцооны түгээлтийн мэдээллээс тооцоолж үүсгэсэн нэхэмжлэхийн мэдээлэл."
              >
                <InvoiceList data={data?.invoices ?? []} />
              </PageCard>
            </TabsContent>
          </Tabs>
        </PageContent>
      </Page>
    </Suspense>
  )
}
export default ShippingCalculationDetailPage
