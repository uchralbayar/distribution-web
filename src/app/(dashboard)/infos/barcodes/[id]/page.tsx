"use client"

import BarcodeHeaderInfo from "@/features/barcodes/barcode-detail/barcode-header-info"
import { BarcodeHeaderInfoSkeleton } from "@/features/barcodes/barcode-detail/barcode-header-info-skeleton"
import { useGetBarcodeById } from "@/features/barcodes/barcode-detail/useGetBarcodeById"
import { LinkedEditButton } from "@/shared/buttons/linked-edit-button"
import { Page } from "@/shared/page"
import { PageBack } from "@/shared/page-back"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageHeader } from "@/shared/page-header"
import { PageTitle } from "@/shared/page-title"
import { useParams } from "next/navigation"
import { Suspense } from "react"

const BarcodeDetailPage = () => {
  const params = useParams()
  const barcodeId = params.id.toString()
  const { data, isLoading, error, refetch } = useGetBarcodeById(barcodeId)

  if (error) {
    throw new Error(error.message)
  }

  return (
    <Suspense>
      <Page>
        <PageHeader>
          <PageBack />
          <PageTitle>Баркодын дэлгэрэнгүй мэдээлэл</PageTitle>
        </PageHeader>
        <PageContent className="flex flex-col gap-4">
          <PageCard
            title="Ерөнхий мэдээлэл"
            description="Баркодын ерөнхий мэдээлэл."
            actions={<LinkedEditButton href={`/infos/barcodes/${barcodeId}/edit`} />}
          >
            {isLoading ? <BarcodeHeaderInfoSkeleton /> : <BarcodeHeaderInfo data={data!} />}
          </PageCard>
        </PageContent>
      </Page>
    </Suspense>
  )
}
export default BarcodeDetailPage
