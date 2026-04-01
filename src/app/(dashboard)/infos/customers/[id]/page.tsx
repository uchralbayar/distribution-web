"use client"

import CustomerHeaderInfo from "@/features/customers/customer-detail/customer-header-info"
import { CustomerHeaderInfoSkeleton } from "@/features/customers/customer-detail/customer-header-info-skeleton"
import PointList from "@/features/customers/customer-detail/point-list"
import AddCustomerPointButton from "@/features/customers/customer-detail/point-list/add-customer-lpoint/add-customer-point-button"
import { useGetCustomerById } from "@/features/customers/customer-detail/useGetCustomerById"
import { LinkedEditButton } from "@/shared/buttons/linked-edit-button"
import { Page } from "@/shared/page"
import { PageBack } from "@/shared/page-back"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageHeader } from "@/shared/page-header"
import { PageTitle } from "@/shared/page-title"
import { useParams } from "next/navigation"
import { Suspense } from "react"

const CustomerDetailPage = () => {
  const params = useParams()
  const customerId = params.id.toString()
  const { data, isLoading } = useGetCustomerById(params.id.toString())

  return (
    <Suspense>
      <Page>
        <PageHeader>
          <PageBack />
          <PageTitle>Харилцагчийн дэлгэрэнгүй мэдээлэл</PageTitle>
        </PageHeader>
        <PageContent className="flex flex-col gap-4">
          <PageCard
            title="Ерөнхий мэдээлэл"
            description="Харилцагчийн ерөнхий мэдээлэл."
            actions={[data && <LinkedEditButton key={0} href={`/infos/customers/${customerId}/edit`} />]}
          >
            {isLoading ? <CustomerHeaderInfoSkeleton /> : <CustomerHeaderInfo data={data!} />}
          </PageCard>
          <PageCard
            title="Харилцагчийн байршлын мэдээлэл"
            description="Тухайн харилцагчид хуваарилагдсан байршлын мэдээлэл."
            actions={
              data && <AddCustomerPointButton key={1} customerId={customerId} isLoading={isLoading} />
            }
          >
            <PointList customer={data!} />
          </PageCard>
        </PageContent>
      </Page>
    </Suspense>
  )
}
export default CustomerDetailPage
