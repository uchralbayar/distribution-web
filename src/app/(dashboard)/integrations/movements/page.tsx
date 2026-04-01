"use client"

import { MovementFilterForm } from "@/modules/integrations/movements/movement-filter/movement-filter-form"
import {
  getMovementFilterQuery,
  MovementFilterParams,
  MovementFilterSchema,
} from "@/modules/integrations/movements/movement-filter/movement-filter-schema"
import { MovementList } from "@/modules/integrations/movements/movement-list"
import DownloadReportBtn from "@/modules/integrations/movements/movement-list/download-report-btn"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

const MovementsPage = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const parsedFilter = MovementFilterSchema.safeParse({
    beginDate: searchParams.get("begin_date") || undefined,
    endDate: searchParams.get("end_date") || undefined,
    searchTerm: searchParams.get("search_term") || undefined,
    outcome_storage_ids: searchParams.getAll("outcome_storage_ids")?.map((id) => id) || undefined,
    income_storage_ids: searchParams.getAll("income_storage_ids")?.map((id) => id) || undefined,
    vendor_ids: searchParams.getAll("vendor_ids")?.map((id) => id) || undefined,
    outcome_send_statuses: searchParams.getAll("outcome_send_statuses")?.map(Number) || undefined,
    outcome_send_to_sap_statuses:
      searchParams.getAll("outcome_send_to_sap_statuses")?.map(Number) || undefined,
    income_send_statuses: searchParams.getAll("income_send_statuses")?.map(Number) || undefined,
    income_send_to_sap_statuses:
      searchParams.getAll("income_send_to_sap_statuses")?.map(Number) || undefined,
    difference_statuses: searchParams.getAll("difference_statuses")?.map(Number) || undefined,
    adjust_outcome_send_statuses:
      searchParams.getAll("adjust_outcome_send_statuses")?.map(Number) || undefined,
    adjust_outcome_send_to_sap_statuses:
      searchParams.getAll("adjust_outcome_send_to_sap_statuses")?.map(Number) || undefined,
    adjust_income_send_statuses:
      searchParams.getAll("adjust_income_send_statuses")?.map(Number) || undefined,
    adjust_income_send_to_sap_statuses:
      searchParams.getAll("adjust_income_send_to_sap_statuses")?.map(Number) || undefined,
    page: searchParams.get("page") || undefined,
    pageSize: searchParams.get("page_size") || undefined,
  })

  if (!parsedFilter.success) {
    throw new Error(parsedFilter.error.message)
  }

  const handleChange = (params: MovementFilterParams) => {
    const query = getMovementFilterQuery(params, "url")
    router.replace(`${pathname}?${query}`)
  }
  return (
    <Page>
      <PageCard
        title="Хөдөлгөөний жагсаалт"
        description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав."
        actions={<DownloadReportBtn params={parsedFilter.data} />}
      >
        <MovementList
          params={parsedFilter.data}
          filter={<MovementFilterForm key={0} filterParams={parsedFilter.data} onChange={handleChange} />}
        />
      </PageCard>
    </Page>
  )
}

export default MovementsPage
