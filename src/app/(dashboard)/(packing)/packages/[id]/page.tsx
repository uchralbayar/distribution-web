"use client"

import { Badge } from "@/components/ui/badge"
import PackageHeaderInfo from "@/modules/packing/packages/package-detail/package-header-info"
import { PackageHeaderInfoSkeleton } from "@/modules/packing/packages/package-detail/package-header-info-skeleton"
import ProductList from "@/modules/packing/packages/package-detail/product-list"
import { useGetPackageById } from "@/modules/packing/packages/package-detail/useGetPackageById"
import { LinkedEditButton } from "@/shared/buttons/linked-edit-button"
import { Page } from "@/shared/page"
import { PageBack } from "@/shared/page-back"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageHeader } from "@/shared/page-header"
import { PageTitle } from "@/shared/page-title"
import { useParams } from "next/navigation"
import { Suspense } from "react"

const PackageDetailPage = () => {
  const params = useParams()
  const packageId = params.id.toString()
  const { isLoading, error, data, refetch } = useGetPackageById(packageId)

  if (error) {
    throw new Error(error.message)
  }

  return (
    <Suspense>
      <Page>
        <PageHeader>
          <PageBack />
          <PageTitle>Пакежийн дэлгэрэнгүй мэдээлэл</PageTitle>
          <Badge variant={"outline"}>{data?.status.description ?? "Status"}</Badge>
        </PageHeader>
        <PageContent className="flex flex-col gap-4">
          <PageCard
            title="Ерөнхий мэдээлэл"
            description="Пакежийн ерөнхий мэдээлэл."
            actions={data?.status.id == 0 && <LinkedEditButton href={`/packages/${packageId}/edit`} />}
          >
            {isLoading ? <PackageHeaderInfoSkeleton /> : <PackageHeaderInfo data={data!} />}
          </PageCard>
          <PageCard
            title="Барааны мэдээлэл"
            description="Тухайн захиалгад хуваарилагдсан барааны мэдээлэл."
          >
            <ProductList packages={data!} onChanged={refetch} />
          </PageCard>
        </PageContent>
      </Page>
    </Suspense>
  )
}
export default PackageDetailPage
