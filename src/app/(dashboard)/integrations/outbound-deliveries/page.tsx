"use client"

import { OutboundDeliveriesFilterForm } from "@/modules/integrations/outbound-deliveries/outbound-deliveries-filter/outbound-deliveries-filter-form"
import {
  getOutboundDeliveriesFilterQuery,
  OutboundDeliveriesFilterParams,
  OutboundDeliveriesFilterSchema,
} from "@/modules/integrations/outbound-deliveries/outbound-deliveries-filter/outbound-deliveries-filter-schema"
import { OutboundDeliveriesList } from "@/modules/integrations/outbound-deliveries/outbound-deliveries-list"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

const SapOutboundDeliveriesPage = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const parsedFilter = OutboundDeliveriesFilterSchema.safeParse({
    beginDate: searchParams.get("begin_date") || undefined,
    endDate: searchParams.get("end_date") || undefined,
    searchTerm: searchParams.get("search_term") || undefined,
    storage_ids: searchParams.getAll("storage_ids")?.map((id) => id) || undefined,
    receive_storage_ids: searchParams.getAll("receive_storage_ids")?.map((id) => id) || undefined,
    vendor_ids: searchParams.getAll("vendor_ids")?.map((id) => id) || undefined,
    send_to_sap_statuses:
      searchParams.getAll("send_to_sap_statuses")?.map((status) => Number(status)) || undefined,
    page: searchParams.get("page") || undefined,
    pageSize: searchParams.get("page_size") || undefined,
  })

  if (!parsedFilter.success) {
    throw new Error(parsedFilter.error.message)
  }

  const handleChange = (params: OutboundDeliveriesFilterParams) => {
    var query = getOutboundDeliveriesFilterQuery(params, "url")
    router.replace(`${pathname}?${query}`)
  }
  return (
    <>
      <Page>
        <PageCard
          title="Компани хоорондын худалдан авалтын захиалгын жагсаалт"
          description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав."
        >
          <OutboundDeliveriesList
            params={parsedFilter.data}
            filter={
              <OutboundDeliveriesFilterForm
                key={0}
                filterParams={parsedFilter.data}
                onChange={handleChange}
              />
            }
          />
        </PageCard>
      </Page>
    </>
  )
}

export default SapOutboundDeliveriesPage
