"use client"

import { useGet__Entity__ById } from "@/modules/masterdata/__entity_plural__/data/use-cases/queries/useGet__Entity__ById"
import { __Entity__Constants } from "@/modules/masterdata/__entity_plural__/ui/constants"
import { __Entity__ActionBar } from "@/modules/masterdata/__entity_plural__/ui/detail/action-bar"
import { __Entity__HeaderInfo } from "@/modules/masterdata/__entity_plural__/ui/detail/header-info"
import { __Entity__HeaderInfoSkeleton } from "@/modules/masterdata/__entity_plural__/ui/detail/header-info/skeleton"
import { Page } from "@/shared/page"
import { PageBack } from "@/shared/page-back"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageHeader } from "@/shared/page-header"
import { PageTitle } from "@/shared/page-title"
import { ViewError } from "@/shared/view-error"
import { useParams } from "next/navigation"
import { Suspense } from "react"

export default function __Entity__DetailPage() {
  const params = useParams()
  const { data, isLoading, error } = useGet__Entity__ById(params.id.toString())
  return (
    <Suspense>
      <Page>
        <PageHeader>
          <PageBack />
          <PageTitle>{__Entity__Constants.texts.detail.title}</PageTitle>
        </PageHeader>
        <PageContent className="flex flex-col gap-4">
          <PageCard
            title={__Entity__Constants.texts.detail.header.title}
            description={__Entity__Constants.texts.detail.header.description}
            actions={data && __Entity__ActionBar({ id: data.id })}
          >
            {isLoading ? (
              <__Entity__HeaderInfoSkeleton />
            ) : error ? (
              <ViewError error={error} />
            ) : (
              <__Entity__HeaderInfo data={data!} />
            )}
          </PageCard>
        </PageContent>
      </Page>
    </Suspense>
  )
}

