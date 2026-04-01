"use client"

import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import SapProductList from "@/modules/integrations/sap/purchase-orders/purchase-order-detail/product-list"
import { PurchaseOrderHeaderInfo } from "@/modules/integrations/sap/purchase-orders/purchase-order-detail/purchase-order-header-info"
import { SapPurchaseOrderHeaderInfoSkeleton } from "@/modules/integrations/sap/purchase-orders/purchase-order-detail/purchase-order-header-info-skeleton"
import SapRetrievedItemList from "@/modules/integrations/sap/purchase-orders/purchase-order-detail/retrieved-item-list"
import { useGetPurchaseOrderById } from "@/modules/integrations/sap/purchase-orders/purchase-order-detail/useGetPurchaseOrderById"
import { Page } from "@/shared/page"
import { PageBack } from "@/shared/page-back"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageHeader } from "@/shared/page-header"
import { PageTitle } from "@/shared/page-title"
import { useParams } from "next/navigation"
import { Suspense } from "react"

const PurchaseOrderDetailPage = () => {
  const params = useParams()
  const purchaseOrderId = params.id.toString()
  const { isLoading, error, data } = useGetPurchaseOrderById(purchaseOrderId)

  if (error) {
    throw new Error(error.message)
  }

  return (
    <Suspense>
      <Page>
        <PageHeader>
          <PageBack />
          <PageTitle>Худалдан авалтын захиалгын дэлгэрэнгүй мэдээлэл</PageTitle>
          <Badge variant={"outline"}>{data?.sendStatus.description ?? "Status"}</Badge>
        </PageHeader>
        <PageContent className="flex flex-col gap-4">
          <PageCard title="Ерөнхий мэдээлэл" description="Худалдан авалтын захиалгын ерөнхий мэдээлэл.">
            {isLoading ? <SapPurchaseOrderHeaderInfoSkeleton /> : <PurchaseOrderHeaderInfo data={data!} />}
          </PageCard>
          <Tabs defaultValue="lineitems" className="space-y-2">
            <div className="flex flex-row items-center justify-between">
              <TabsList>
                <TabsTrigger value="lineitems">Бараа ({data?.lineItems.length ?? 0})</TabsTrigger>
                <TabsTrigger value="retrieveditems">
                  SAP-аас татсан ({data?.retrievedItems.length ?? 0})
                </TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="lineitems">
              <PageCard
                title="Барааны мэдээлэл"
                description="Тухайн худалдан авалтын захиалгын барааны мэдээлэл."
              >
                <SapProductList purchaseOrder={data!} />
              </PageCard>
            </TabsContent>
            <TabsContent value="retrieveditems">
              <PageCard
                title="Татсан барааны мэдээлэл"
                description="Тухайн худалдан авалтын захиалгын SAP дээр үүссэн PO-ийн барааны мэдээлэл."
              >
                <SapRetrievedItemList purchaseOrder={data!} />
              </PageCard>
            </TabsContent>
          </Tabs>
        </PageContent>
      </Page>
    </Suspense>
  )
}

export default PurchaseOrderDetailPage
