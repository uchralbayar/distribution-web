"use client"

import TariffHeaderInfo from "@/features/tariffs/components/tariff-detail/tariff-header-info"
import { TariffHeaderInfoSkeleton } from "@/features/tariffs/components/tariff-detail/tariff-header-info-skeleton"
import useGetTariffById from "@/features/tariffs/hooks/useGetTariffById"
import { LinkedEditButton } from "@/shared/buttons/linked-edit-button"
import { Page } from "@/shared/page"
import { PageBack } from "@/shared/page-back"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageHeader } from "@/shared/page-header"
import { PageTitle } from "@/shared/page-title"
import { useParams } from "next/navigation"
import { Suspense } from "react"

const TariffDetailPage = () => {
  const params = useParams()
  const tariffId = params.id.toString()
  const { data, isLoading, error } = useGetTariffById(tariffId)

  if (error) {
    throw new Error(error.message)
  }

  return (
    <Suspense>
      <Page>
        <PageHeader>
          <PageBack />
          <PageTitle>Тарифын дэлгэрэнгүй мэдээлэл</PageTitle>
        </PageHeader>
        <PageContent className="flex flex-col gap-4">
          <PageCard
            title="Ерөнхий мэдээлэл"
            description="Тарифын ерөнхий мэдээлэл."
            actions={[<LinkedEditButton key={tariffId} href={`/tariffs/${tariffId}/edit`} />]}
          >
            {isLoading ? <TariffHeaderInfoSkeleton /> : <TariffHeaderInfo data={data!} />}
          </PageCard>
        </PageContent>
      </Page>
    </Suspense>
  )
}
export default TariffDetailPage
