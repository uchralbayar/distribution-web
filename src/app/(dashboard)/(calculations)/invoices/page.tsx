"use client"

import { InvoiceFilterForm } from "@/modules/calculations/invoices/invoice-filter/invoice-filter-form"
import {
  getInvoiceFilterQuery,
  InvoiceFilterParams,
  InvoiceFilterSchema,
} from "@/modules/calculations/invoices/invoice-filter/invoice-filter-schema"
import InvoiceList from "@/modules/calculations/invoices/invoice-list"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

const InvoicesPage = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const parsedFilter = InvoiceFilterSchema.safeParse({
    beginDate: searchParams.get("begin_date") || undefined,
    endDate: searchParams.get("end_date") || undefined,
    searchTerm: searchParams.get("search_term") || undefined,
    statuses: searchParams.getAll("statuses")?.map((status) => Number(status)) || undefined,
    division_ids: searchParams.getAll("division_ids")?.map((division_ids) => division_ids) || undefined,
    page: searchParams.get("page") || undefined,
    pageSize: searchParams.get("page_size") || undefined,
  })

  if (!parsedFilter.success) {
    throw new Error(parsedFilter.error.message)
  }

  const handleChange = (params: InvoiceFilterParams) => {
    var query = getInvoiceFilterQuery(params, "url")
    router.replace(`${pathname}?${query}`)
  }

  return (
    <Page>
      <PageContent>
        <PageCard
          title="Нэхэмжлэхийн жагсаалт"
          description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав."
        >
          <InvoiceList
            params={parsedFilter.data}
            filter={<InvoiceFilterForm key={0} filterParams={parsedFilter.data} onChange={handleChange} />}
          />
        </PageCard>
      </PageContent>
    </Page>
  )
}

export default InvoicesPage
