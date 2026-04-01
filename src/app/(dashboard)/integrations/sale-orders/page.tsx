"use client"

import { SaleOrderFilterForm } from "@/modules/integrations/sap/sale-orders/sale-order-filter/sale-order-filter-form"
import {
  getSaleOrderFilterQuery,
  SaleOrderFilterParams,
  SaleOrderFilterSchema,
} from "@/modules/integrations/sap/sale-orders/sale-order-filter/sale-order-filter-schema"
import { SapSaleOrderList } from "@/modules/integrations/sap/sale-orders/sale-order-list"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

const SapSaleOrdersPage = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const parsedFilter = SaleOrderFilterSchema.safeParse({
    searchTerm: searchParams.get("search_term") || undefined,
    beginDate: searchParams.get("begin_date") || undefined,
    endDate: searchParams.get("end_date") || undefined,
    storage_ids: searchParams.getAll("storage_ids")?.map((id) => id) || undefined,
    vendor_ids: searchParams.getAll("vendor_ids")?.map((id) => id) || undefined,
    order_created_by_storage_ids:
      searchParams.getAll("order_created_by_storage_ids")?.map((id) => id) || undefined,
    send_statuses: searchParams.getAll("send_statuses")?.map((status) => Number(status)) || undefined,
    page: searchParams.get("page") || undefined,
    pageSize: searchParams.get("page_size") || undefined,
  })

  if (!parsedFilter.success) {
    throw new Error(parsedFilter.error.message)
  }

  const handleChange = (params: SaleOrderFilterParams) => {
    var query = getSaleOrderFilterQuery(params, "url")
    router.replace(`${pathname}?${query}`)
  }
  return (
    <>
      <Page>
        <PageCard
          title="Борлуулалтын захиалгын жагсаалт"
          description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав."
        >
          <SapSaleOrderList
            params={parsedFilter.data}
            filter={
              <SaleOrderFilterForm key={0} filterParams={parsedFilter.data} onChange={handleChange} />
            }
          />
        </PageCard>
      </Page>
    </>
  )
}

export default SapSaleOrdersPage
