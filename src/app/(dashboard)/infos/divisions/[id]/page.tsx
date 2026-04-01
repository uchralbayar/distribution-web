"use client"

import { useGetDivisionById } from "@/modules/masterdata/divisions/data/use-cases/queries/useGetDivisionById"
import { DivisionConstants } from "@/modules/masterdata/divisions/ui/constants"
import { DivisionActionBar } from "@/modules/masterdata/divisions/ui/detail/action-bar"
import { DivisionHeaderInfo } from "@/modules/masterdata/divisions/ui/detail/header-info"
import { DivisionHeaderInfoSkeleton } from "@/modules/masterdata/divisions/ui/detail/header-info/skeleton"
import { Page } from "@/shared/page"
import { PageBack } from "@/shared/page-back"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageHeader } from "@/shared/page-header"
import { PageTitle } from "@/shared/page-title"
import { ViewError } from "@/shared/view-error"
import { useParams } from "next/navigation"
import { Suspense } from "react"

export default function DivisionDetailPage() {
  const params = useParams()
  const { data, isLoading, error } = useGetDivisionById(params.id.toString())
  return (
    <Suspense>
      <Page>
        <PageHeader>
          <PageBack />
          <PageTitle>{DivisionConstants.texts.detail.title}</PageTitle>
        </PageHeader>
        <PageContent className="flex flex-col gap-4">
          <PageCard
            title={DivisionConstants.texts.detail.header.title}
            description={DivisionConstants.texts.detail.header.description}
            actions={data && DivisionActionBar({ id: data.id })}
          >
            {isLoading ? (
              <DivisionHeaderInfoSkeleton />
            ) : error ? (
              <ViewError error={error} />
            ) : (
              <DivisionHeaderInfo data={data!} />
            )}
          </PageCard>
        </PageContent>
      </Page>
    </Suspense>
  )
}
