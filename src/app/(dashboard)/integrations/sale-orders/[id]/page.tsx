"use client"

import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SapProductList } from "@/modules/integrations/sap/sale-orders/sale-order-detail/product-list"
import { SapSaleOrderHeaderInfo } from "@/modules/integrations/sap/sale-orders/sale-order-detail/sale-order-header-info"
import { SapSaleOrderHeaderInfoSkeleton } from "@/modules/integrations/sap/sale-orders/sale-order-detail/sale-order-header-info-skeleton"
import { useGetSapSaleOrderById } from "@/modules/integrations/sap/sale-orders/sale-order-detail/useGetSapSaleOrderById"
import { Page } from "@/shared/page"
import { PageBack } from "@/shared/page-back"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageHeader } from "@/shared/page-header"
import { PageTitle } from "@/shared/page-title"
import { useParams } from "next/navigation"
import { Suspense } from "react"

const SaleOrderDetailPage = () => {
  const params = useParams()
  const saleOrderId = params.id.toString()
  const { isLoading, error, data } = useGetSapSaleOrderById(saleOrderId)

  if (error) {
    throw new Error(error.message)
  }

  return (
    <Suspense>
      <Page>
        <PageHeader>
          <PageBack />
          <PageTitle>Борлуулалтын захиалгын дэлгэрэнгүй мэдээлэл</PageTitle>
          <Badge variant={"outline"}>{data?.sendStatus.description ?? "Status"}</Badge>
        </PageHeader>
        <PageContent className="flex flex-col gap-4">
          <PageCard title="Ерөнхий мэдээлэл" description="Борлуулалтын захиалгын ерөнхий мэдээлэл.">
            {isLoading ? <SapSaleOrderHeaderInfoSkeleton /> : <SapSaleOrderHeaderInfo data={data!} />}
          </PageCard>
          <Tabs defaultValue="lineitems" className="space-y-2">
            <div className="flex flex-row items-center justify-between">
              <TabsList>
                <TabsTrigger value="lineitems">Бараа ({data?.lineItems.length ?? 0})</TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="lineitems">
              <PageCard
                title="Барааны мэдээлэл"
                description="Тухайн борлуулалтын захиалгын барааны мэдээлэл."
              >
                <SapProductList saleOrder={data!} />
              </PageCard>
            </TabsContent>
          </Tabs>
        </PageContent>
      </Page>
    </Suspense>
  )
}
export default SaleOrderDetailPage
