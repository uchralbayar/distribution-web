"use client"

import InfoBreadcrumb from "../breadcrumb"
import { SearchWithOptions } from "@/components/search-with-options"
import PointList from "@/features/infos/points/components/point-list"
import {
  getPointFilterQuery,
  PointFilterParams,
  PointFilterSchema,
} from "@/features/infos/points/components/point-list/filters/schema"
import { LinkedCreateButton } from "@/shared/buttons/linked-create-button"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

const PointsPage = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const parsedFilter = PointFilterSchema.safeParse({
    searchTerm: searchParams.get("search_term") || undefined,
    searchBy: searchParams.get("search_by") || "code",
    page: searchParams.get("page") || undefined,
    pageSize: searchParams.get("page_size") || undefined,
  })

  if (!parsedFilter.success) {
    throw new Error(parsedFilter.error.message)
  }

  const handleChange = (params: PointFilterParams) => {
    var query = getPointFilterQuery(params, "url")
    router.replace(`${pathname}?${query}`)
  }

  return (
    <>
      <InfoBreadcrumb currentTitle="Харилцагчийн байршил" />
      <Page>
        <PageContent>
          <PageCard
            title="Харилцагчийн байршлын жагсаалт"
            description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав."
            actions={[
              <LinkedCreateButton
                key={0}
                text="Шинэ харилцагчийн байршил үүсгэх"
                href="/infos/points/create"
              />,
            ]}
          >
            <PointList
              params={parsedFilter.data}
              filter={
                <SearchWithOptions
                  key={0}
                  options={[
                    { key: "code", title: "Код" },
                    { key: "name", title: "Нэр" },
                    { key: "customer_code", title: "Харилцагчийн код" },
                    { key: "customer_name", title: "Харилцагчийн нэр" },
                    { key: "customer_parent_name", title: "Харилцагчийн овог" },
                    { key: "customer_registry_number", title: "Харилцагчийн РД" },
                    { key: "customer_phone", title: "Харилцагчийн утас" },
                  ]}
                  filterData={{
                    searchTerm: parsedFilter.data.searchTerm,
                    searchBy: parsedFilter.data.searchBy ?? "code",
                    page: parsedFilter.data.page as number,
                    pageSize: parsedFilter.data.pageSize as number,
                  }}
                  className="w-[400px]"
                  onFilterChange={handleChange}
                />
              }
            />
          </PageCard>
        </PageContent>
      </Page>
    </>
  )
}

export default PointsPage
