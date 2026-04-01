"use client"

import { Badge } from "@/components/ui/badge"
import InvoiceHeaderInfo from "@/modules/calculations/invoices/invoice-detail/invoice-header-info"
import { InvoiceHeaderInfoSkeleton } from "@/modules/calculations/invoices/invoice-detail/invoice-header-info-skeleton"
import ProductList from "@/modules/calculations/invoices/invoice-detail/product-list"
import { useGetInvoiceById } from "@/modules/calculations/invoices/invoice-detail/useGetInvoiceById"
import InvoiceHeaderButtons from "@/modules/calculations/invoices/invoice-header-buttons"
import { Page } from "@/shared/page"
import { PageBack } from "@/shared/page-back"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageHeader } from "@/shared/page-header"
import { PageTitle } from "@/shared/page-title"
import { useParams } from "next/navigation"
import { Suspense } from "react"

const InvoiceDetailPage = () => {
  const params = useParams()
  const invoiceId = params.id.toString()
  const { data, isLoading, error, refetch } = useGetInvoiceById(invoiceId)

  if (error) {
    throw new Error(error.message)
  }

  return (
    <Suspense>
      <Page>
        <PageHeader>
          <PageBack />
          <PageTitle>Нэхэмжлэхийн дэлгэрэнгүй мэдээлэл</PageTitle>
          <Badge variant={"outline"}>{data?.status.description ?? "Status"}</Badge>
        </PageHeader>
        <PageContent className="flex flex-col gap-4">
          <PageCard
            title="Ерөнхий мэдээлэл"
            description="Нэхэмжлэхийн ерөнхий мэдээлэл."
            actions={[data && <InvoiceHeaderButtons key={data.id} invoice={data} onChanged={refetch} />]}
          >
            {isLoading ? <InvoiceHeaderInfoSkeleton /> : <InvoiceHeaderInfo data={data!} />}
          </PageCard>
          <PageCard
            title="Барааны мэдээлэл"
            description="Тухайн захиалгад хуваарилагдсан барааны мэдээлэл."
          >
            <ProductList isLoading={isLoading} invoice={data!} onChanged={refetch} />
          </PageCard>
        </PageContent>
      </Page>
    </Suspense>
  )
}
export default InvoiceDetailPage
