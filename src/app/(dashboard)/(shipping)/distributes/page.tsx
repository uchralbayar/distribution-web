"use client"

import { ExportDistributeListButton } from "@/modules/shipping/distributes/components/distribute-actions/ExportDistributeListButton"
import { CreateDistributeButton } from "@/modules/shipping/distributes/components/distribute-actions/create-distribute-button"
import DistributeList from "@/modules/shipping/distributes/components/distribute-list"
import { DistributeFilterForm } from "@/modules/shipping/distributes/components/distribute-list/distribute-filter/distribute-filter-form"
import {
  DistributeFilterParams,
  DistributeFilterSchema,
  getDistributeFilterQuery,
} from "@/modules/shipping/distributes/components/distribute-list/distribute-filter/distribute-filter-schema"
import { LinkedCreateButton } from "@/shared/buttons/linked-create-button"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

const DistributesPage = () => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const parsedFilter = DistributeFilterSchema.safeParse({
    beginDate: searchParams.get("begin_date") || undefined,
    endDate: searchParams.get("end_date") || undefined,
    searchTerm: searchParams.get("search_term") || undefined,
    statuses: searchParams.getAll("statuses")?.map((status) => Number(status)) || undefined,
    transport_ids: searchParams.getAll("transport_ids")?.map((id) => id) || undefined,
    distributor_ids: searchParams.getAll("distributor_ids")?.map((id) => id) || undefined,
    driver_ids: searchParams.getAll("driver_ids")?.map((id) => id) || undefined,
    page: searchParams.get("page") || undefined,
    pageSize: searchParams.get("page_size") || undefined,
  })

  if (!parsedFilter.success) {
    throw new Error(parsedFilter.error.message)
  }

  const handleChange = (params: DistributeFilterParams) => {
    var query = getDistributeFilterQuery(params, "url")
    router.replace(`${pathname}?${query}`)
  }

  return (
    <Page>
      <PageContent>
        <PageCard
          title="Түгээлтийн жагсаалт"
          description="Түгээлтийн ерөнхий мэдээллийг жагсаалтаар харуулав."
          actions={[
            <ExportDistributeListButton filterParams={parsedFilter.data} key={0} />,
            <CreateDistributeButton key={1} />,
          ]}
        >
          <DistributeList
            params={parsedFilter.data}
            filter={
              <DistributeFilterForm key={0} filterParams={parsedFilter.data} onChange={handleChange} />
            }
          />
        </PageCard>
      </PageContent>
    </Page>
  )
}

export default DistributesPage
