"use client"

import { PackageFilterForm } from "@/modules/packing/packages/package-filter/package-filter-form"
import {
  PackageFilterParams,
  PackageFilterSchema,
  getPackageFilterQuery,
} from "@/modules/packing/packages/package-filter/package-filter-schema"
import PackageList from "@/modules/packing/packages/package-list"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

const PackagesPage = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const parsedFilter = PackageFilterSchema.safeParse({
    beginDate: searchParams.get("begin_date") || undefined,
    endDate: searchParams.get("end_date") || undefined,
    searchTerm: searchParams.get("search_term") || undefined,
    statuses: searchParams.getAll("statuses")?.map((status) => Number(status)) || undefined,
    from_storage_ids: searchParams.getAll("from_storage_ids")?.map((id) => id) || undefined,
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

  const handleChange = (params: PackageFilterParams) => {
    var query = getPackageFilterQuery(params, "url")
    router.replace(`${pathname}?${query}`)
  }

  return (
    <Page>
      <PageCard title="Пакежийн жагсаалт" description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав.">
        <PackageList
          params={parsedFilter.data}
          filter={<PackageFilterForm key={0} filterParams={parsedFilter.data} onChange={handleChange} />}
        />
      </PageCard>
    </Page>
  )
}

export default PackagesPage
