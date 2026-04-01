"use client"

import { DeliveryFilterForm } from "@/modules/shipping/deliveries/delivery-filter/delivery-filter-form"
import {
  DeliveryFilterParams,
  DeliveryFilterSchema,
  getDeliveryFilterQuery,
} from "@/modules/shipping/deliveries/delivery-filter/delivery-filter-schema"
import DeliveryList from "@/modules/shipping/deliveries/delivery-list"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

const DeliveriesPage = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const parsedFilter = DeliveryFilterSchema.safeParse({
    beginDate: searchParams.get("begin_date") || undefined,
    endDate: searchParams.get("end_date") || undefined,
    searchTerm: searchParams.get("search_term") || undefined,
    statuses: searchParams.getAll("statuses")?.map((status) => Number(status)) || undefined,
    region_ids: searchParams.getAll("region_ids")?.map((region_ids) => region_ids) || undefined,
    aimag_ids: searchParams.getAll("aimag_ids")?.map((aimag_ids) => aimag_ids) || undefined,
    soum_ids: searchParams.getAll("soum_ids")?.map((soum_ids) => soum_ids) || undefined,
    bag_ids: searchParams.getAll("bag_ids")?.map((bag_ids) => bag_ids) || undefined,
    page: searchParams.get("page") || undefined,
    pageSize: searchParams.get("page_size") || undefined,
  })

  if (!parsedFilter.success) {
    throw new Error(parsedFilter.error.message)
  }

  const handleChange = (params: DeliveryFilterParams) => {
    var query = getDeliveryFilterQuery(params, "url")
    router.replace(`${pathname}?${query}`)
  }

  return (
    <Page>
      <PageCard title="Хүргэлтийн жагсаалт" description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав.">
        <DeliveryList
          params={parsedFilter.data}
          filter={<DeliveryFilterForm key={0} filterParams={parsedFilter.data} onChange={handleChange} />}
        />
      </PageCard>
    </Page>
  )
}

export default DeliveriesPage
