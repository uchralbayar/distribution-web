"use client"

import BarcodeList from "@/features/products/product-detail/barcode-list"
import ProductHeaderInfo from "@/features/products/product-detail/product-header-info"
import { ProductHeaderInfoSkeleton } from "@/features/products/product-detail/product-header-info-skeleton"
import { useGetProductById } from "@/features/products/product-detail/useGetProductById"
import { LinkedEditButton } from "@/shared/buttons/linked-edit-button"
import { Page } from "@/shared/page"
import { PageBack } from "@/shared/page-back"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageHeader } from "@/shared/page-header"
import { PageTitle } from "@/shared/page-title"
import { useParams } from "next/navigation"
import { Suspense } from "react"

const ProductDetailPage = () => {
  const params = useParams()
  const productId = params.id.toString()
  const { data, isLoading, error, refetch } = useGetProductById(productId)

  if (error) {
    throw new Error(error.message)
  }

  return (
    <Suspense>
      <Page>
        <PageHeader>
          <PageBack />
          <PageTitle>Барааны дэлгэрэнгүй мэдээлэл</PageTitle>
        </PageHeader>
        <PageContent className="flex flex-col gap-4">
          <PageCard
            title="Ерөнхий мэдээлэл"
            description="Барааны ерөнхий мэдээлэл."
            actions={<LinkedEditButton href={`/infos/products/${productId}/edit`} />}
          >
            {isLoading ? <ProductHeaderInfoSkeleton /> : <ProductHeaderInfo data={data!} />}
          </PageCard>
          <PageCard title="Баркодын мэдээлэл" description="Тухайн барааны баркодын мэдээлэл.">
            <BarcodeList product={data!} onChanged={refetch} />
          </PageCard>
        </PageContent>
      </Page>
    </Suspense>
  )
}
export default ProductDetailPage
