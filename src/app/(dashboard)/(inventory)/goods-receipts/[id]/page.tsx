"use client"

import { Badge } from "@/components/ui/badge"
import GoodsReceiptHeaderInfo from "@/modules/inventory/goods-receipts/goods-receipt-detail/goods-receipt-header-info"
import { GoodsReceiptHeaderInfoSkeleton } from "@/modules/inventory/goods-receipts/goods-receipt-detail/goods-receipt-header-info-skeleton"
import { LineItemList } from "@/modules/inventory/goods-receipts/goods-receipt-detail/line-item-list"
import { useGetGoodsReceiptById } from "@/modules/inventory/goods-receipts/goods-receipt-detail/useGetGoodsReceiptById"
import { Page } from "@/shared/page"
import { PageBack } from "@/shared/page-back"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageHeader } from "@/shared/page-header"
import { PageTitle } from "@/shared/page-title"
import { useParams } from "next/navigation"
import { Suspense } from "react"

const GoodsReceiptDetailPage = () => {
  const params = useParams()
  const goodsReceiptId = params.id.toString()
  const { isLoading, error, data } = useGetGoodsReceiptById(goodsReceiptId)

  if (error) {
    throw new Error(error.message)
  }

  return (
    <Suspense>
      <Page>
        <PageHeader>
          <PageBack />
          <PageTitle>Хүлээн авалтын дэлгэрэнгүй мэдээлэл</PageTitle>
          <Badge variant={"outline"}>{data?.status.description ?? "Status"}</Badge>
        </PageHeader>
        <PageContent className="flex flex-col gap-4">
          <PageCard title="Ерөнхий мэдээлэл" description="Хүлээн авалтын ерөнхий мэдээлэл.">
            {isLoading ? <GoodsReceiptHeaderInfoSkeleton /> : <GoodsReceiptHeaderInfo data={data!} />}
          </PageCard>
          <PageCard title="Барааны мэдээлэл" description="Хүлээн авалтын барааны мэдээлэл.">
            <LineItemList goodsReceipt={data!} />
          </PageCard>
        </PageContent>
      </Page>
    </Suspense>
  )
}
export default GoodsReceiptDetailPage
