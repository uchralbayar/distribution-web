"use client"

// import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MovementHeaderButtons } from "@/modules/integrations/movements/movement-detail/header-buttons"
import { IncomeItemList } from "@/modules/integrations/movements/movement-detail/income-item-list"
import PrintIncomeReceiptBtn from "@/modules/integrations/movements/movement-detail/income-item-list/print-income-receipt-btn"
import { MovementHeaderInfo } from "@/modules/integrations/movements/movement-detail/movement-header-info"
import { MovementHeaderInfoSkeleton } from "@/modules/integrations/movements/movement-detail/movement-header-info-skeleton"
import { OutcomeItemList } from "@/modules/integrations/movements/movement-detail/outcome-item-list"
import PrintOutcomeReceiptBtn from "@/modules/integrations/movements/movement-detail/outcome-item-list/print-outcome-receipt-btn"
import { useGetMovementById } from "@/modules/integrations/movements/movement-detail/useGetMovementById"
import { Page } from "@/shared/page"
import { PageBack } from "@/shared/page-back"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageHeader } from "@/shared/page-header"
import { PageTitle } from "@/shared/page-title"
import { useParams } from "next/navigation"
import { Suspense } from "react"

const MovementDetailPage = () => {
  const params = useParams()
  const purchaseOrderId = params.id.toString()
  const { isLoading, error, data, refetch } = useGetMovementById(purchaseOrderId)

  if (error) {
    throw new Error(error.message)
  }

  return (
    <Suspense>
      <Page>
        <PageHeader>
          <PageBack />
          <PageTitle>Хөдөлгөөний дэлгэрэнгүй мэдээлэл</PageTitle>
        </PageHeader>
        <PageContent className="flex flex-col gap-4">
          <PageCard
            title="Ерөнхий мэдээлэл"
            description="Хөдөлгөөний ерөнхий мэдээлэл."
            actions={[data && <MovementHeaderButtons key={data.id} movement={data} onChanged={refetch} />]}
          >
            {isLoading ? <MovementHeaderInfoSkeleton /> : <MovementHeaderInfo data={data!} />}
          </PageCard>
          <Tabs defaultValue="incomeitems" className="space-y-2">
            <div className="flex flex-row items-center justify-between">
              <TabsList>
                <TabsTrigger value="outcomeitems">
                  Зарлагын бараа ({data?.outcomeItems.length ?? 0})
                </TabsTrigger>
                <TabsTrigger value="incomeitems">
                  Орлогын бараа ({data?.incomeItems.length ?? 0})
                </TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="outcomeitems">
              <PageCard
                title="Зарлагын барааны мэдээлэл"
                description="Тухайн хөдөлгөөний зарлагын барааны мэдээлэл."
                actions={data && <PrintOutcomeReceiptBtn data={data} />}
              >
                <OutcomeItemList movement={data!} />
              </PageCard>
            </TabsContent>
            <TabsContent value="incomeitems">
              <PageCard
                title="Орлогын барааны мэдээлэл"
                description="Тухайн хөдөлгөөний орлогын барааны мэдээлэл."
                actions={data && <PrintIncomeReceiptBtn data={data} />}
              >
                <IncomeItemList movement={data!} onChanged={refetch} />
              </PageCard>
            </TabsContent>
          </Tabs>
        </PageContent>
      </Page>
    </Suspense>
  )
}

export default MovementDetailPage
