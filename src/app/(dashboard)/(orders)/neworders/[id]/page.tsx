"use client"

import { useGetOrderById } from "@/modules/orders/neworders/data/use-cases/queries/useGetOrderById"
import { OrderConstants } from "@/modules/orders/neworders/ui/constants"
import { OrderActionBar } from "@/modules/orders/neworders/ui/detail/action-bar"
import { OrderHeaderInfo } from "@/modules/orders/neworders/ui/detail/header-info"
import { OrderHeaderInfoSkeleton } from "@/modules/orders/neworders/ui/detail/header-info/skeleton"
import { Page } from "@/shared/page"
import { PageBack } from "@/shared/page-back"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageHeader } from "@/shared/page-header"
import { PageTitle } from "@/shared/page-title"
import { ViewError } from "@/shared/view-error"
import { useParams } from "next/navigation"
import { Suspense } from "react"

export default function OrderDetailPage() {
  const params = useParams()
  const { data, isLoading, error } = useGetOrderById(params.id.toString())
  return (
    <Suspense>
      <Page>
        <PageHeader>
          <PageBack />
          <PageTitle>{OrderConstants.texts.detail.title}</PageTitle>
        </PageHeader>
        <PageContent className="flex flex-col gap-4">
          <PageCard
            title={OrderConstants.texts.detail.header.title}
            description={OrderConstants.texts.detail.header.description}
            actions={data && OrderActionBar({ id: data.id, type: data.type.name })}
          >
            {isLoading ? (
              <OrderHeaderInfoSkeleton />
            ) : error ? (
              <ViewError error={error} />
            ) : (
              <OrderHeaderInfo data={data!} />
            )}
          </PageCard>
        </PageContent>
      </Page>
    </Suspense>
  )
}
