"use client"

import { ShipmentFilterForm } from "@/modules/shipping/shipments/shipment-filter/shipment-filter-form"
import {
  ShipmentFilterParams,
  ShipmentFilterSchema,
  getShipmentFilterQuery,
} from "@/modules/shipping/shipments/shipment-filter/shipment-filter-schema"
import ShipmentList from "@/modules/shipping/shipments/shipment-list"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

const ShipmentsPage = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const parsedFilter = ShipmentFilterSchema.safeParse({
    beginDate: searchParams.get("begin_date") || undefined,
    endDate: searchParams.get("end_date") || undefined,
    searchTerm: searchParams.get("search_term") || undefined,
    statuses: searchParams.getAll("statuses")?.map((status) => Number(status)) || undefined,
    storage_ids: searchParams.getAll("storage_ids")?.map((id) => id) || undefined,
    page: searchParams.get("page") || undefined,
    pageSize: searchParams.get("page_size") || undefined,
  })

  if (!parsedFilter.success) {
    throw new Error(parsedFilter.error.message)
  }

  const handleChange = (params: ShipmentFilterParams) => {
    var query = getShipmentFilterQuery(params, "url")
    router.replace(`${pathname}?${query}`)
  }

  return (
    <Page>
      <PageCard title="Ачилтын жагсаалт" description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав.">
        <ShipmentList
          params={parsedFilter.data}
          filter={<ShipmentFilterForm key={0} filterParams={parsedFilter.data} onChange={handleChange} />}
        />
      </PageCard>
    </Page>
  )
}

export default ShipmentsPage
