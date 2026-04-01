"use client"

import { PurchaseOrderFilterForm } from "@/modules/integrations/sap/purchase-orders/purchase-order-filter/purchase-order-filter-form"
import {
  getPurchaseOrderFilterQuery,
  PurchaseOrderFilterParams,
  PurchaseOrderFilterSchema,
} from "@/modules/integrations/sap/purchase-orders/purchase-order-filter/purchase-order-filter-schema"
import { PurchaseOrderList } from "@/modules/integrations/sap/purchase-orders/purchase-order-list"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

const SapPurchaseOrdersPage = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const parsedFilter = PurchaseOrderFilterSchema.safeParse({
    beginDate: searchParams.get("begin_date") || undefined,
    endDate: searchParams.get("end_date") || undefined,
    searchTerm: searchParams.get("search_term") || undefined,
    storage_ids: searchParams.getAll("storage_ids")?.map((id) => id) || undefined,
    from_storage_ids: searchParams.getAll("from_storage_ids")?.map((id) => id) || undefined,
    send_statuses: searchParams.getAll("send_statuses")?.map((status) => Number(status)) || undefined,
    page: searchParams.get("page") || undefined,
    pageSize: searchParams.get("page_size") || undefined,
  })

  if (!parsedFilter.success) {
    throw new Error(parsedFilter.error.message)
  }

  const handleChange = (params: PurchaseOrderFilterParams) => {
    var query = getPurchaseOrderFilterQuery(params, "url")
    router.replace(`${pathname}?${query}`)
  }
  return (
    <>
      <Page>
        <PageCard
          title="Худалдан авалтын захиалгын жагсаалт"
          description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав."
        >
          <PurchaseOrderList
            params={parsedFilter.data}
            filter={
              <PurchaseOrderFilterForm key={0} filterParams={parsedFilter.data} onChange={handleChange} />
            }
          />
        </PageCard>
      </Page>
    </>
  )
}

export default SapPurchaseOrdersPage
