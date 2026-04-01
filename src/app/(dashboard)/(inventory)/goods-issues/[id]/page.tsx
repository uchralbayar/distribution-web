"use client"

import { StateChangeLogButton } from "@/components/state-change-logs/state-change-log-button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useGetGoodsIssueById } from "@/modules/inventory/goods-issues/data/use-cases/queries/useGetGoodsIssueById"
import { PrintGoodsIssueByIdButton } from "@/modules/inventory/goods-issues/ui/buttons/PrintGoodsIssueByIdButton"
import { GoodsIssueConstants } from "@/modules/inventory/goods-issues/ui/constants"
import { GoodsIssueHeaderInfo } from "@/modules/inventory/goods-issues/ui/detail/header-info"
import { GoodsIssueHeaderInfoSkeleton } from "@/modules/inventory/goods-issues/ui/detail/header-info/skeleton"
import { LineItemList } from "@/modules/inventory/goods-issues/ui/detail/line-item-list"
import { PreparedGoodList } from "@/modules/inventory/goods-issues/ui/detail/prepared-good-list"
import { Page } from "@/shared/page"
import { PageBack } from "@/shared/page-back"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageHeader } from "@/shared/page-header"
import { PageTitle } from "@/shared/page-title"
import { ViewError } from "@/shared/view-error"
import { useParams } from "next/navigation"
import { Suspense } from "react"

export default function GoodsIssueDetailPage() {
  const params = useParams()
  const goodsIssueId = params.id.toString()
  const { isLoading, error, data } = useGetGoodsIssueById(goodsIssueId, true)
  return (
    <Suspense>
      <Page>
        <PageHeader>
          <PageBack />
          <PageTitle>{GoodsIssueConstants.texts.detail.title}</PageTitle>
          <Badge variant={"outline"}>{data?.status.description ?? "Status"}</Badge>
          {data && (
            <StateChangeLogButton
              key={data.id}
              title="Бараа гаргалтын төлвийн түүх"
              description="Энд бараа гаргалтын төвлийн мэдээлэл хэрхэн өөрчлөгдсөн түүхийг харуулна."
              data={data.statusChanges}
            />
          )}
        </PageHeader>
        <PageContent className="flex flex-col gap-4">
          <PageCard
            title={GoodsIssueConstants.texts.detail.header.title}
            description={GoodsIssueConstants.texts.detail.header.description}
            actions={<PrintGoodsIssueByIdButton id={goodsIssueId} />}
          >
            {isLoading ? (
              <GoodsIssueHeaderInfoSkeleton />
            ) : error ? (
              <ViewError error={error} />
            ) : (
              <GoodsIssueHeaderInfo data={data!} />
            )}
          </PageCard>
          <Tabs defaultValue="lineitems" className="space-y-2">
            <div className="flex flex-row items-center justify-between">
              <TabsList>
                <TabsTrigger value="lineitems">Бараа ({data?.lineItems.length ?? 0})</TabsTrigger>
                <TabsTrigger value="goodsissues">
                  Бэлтгэсэн түүх ({data?.preparedGoods.length ?? 0})
                </TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="lineitems">
              <PageCard title="Барааны мэдээлэл" description="Тухайн бараа гаргалтын барааны мэдээлэл.">
                <LineItemList goodsIssue={data!} />
              </PageCard>
            </TabsContent>
            <TabsContent value="goodsissues">
              <PageCard title="Бараа бэлтгэсэн мэдээлэл">
                <PreparedGoodList goodsIssue={data!} />
              </PageCard>
            </TabsContent>
          </Tabs>
        </PageContent>
      </Page>
    </Suspense>
  )
}
