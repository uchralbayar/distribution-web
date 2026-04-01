"use client"

import InfoBreadcrumb from "../breadcrumb"
import { SearchWithOptions } from "@/components/search-with-options"
import LocationList from "@/features/infos/locations/components/location-list"
import {
  getLocationFilterQuery,
  LocationFilterParams,
  LocationFilterSchema,
} from "@/features/infos/locations/components/location-list/filters/schema"
import { LinkedCreateButton } from "@/shared/buttons/linked-create-button"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

const LocationsPage = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const parsedFilter = LocationFilterSchema.safeParse({
    searchTerm: searchParams.get("search_term") || undefined,
    searchColumns: searchParams.get("search_columns") || "Name",
    page: searchParams.get("page") || undefined,
    pageSize: searchParams.get("page_size") || undefined,
  })

  if (!parsedFilter.success) {
    throw new Error(parsedFilter.error.message)
  }

  const handleChange = (params: LocationFilterParams) => {
    var query = getLocationFilterQuery(params, "url")
    router.replace(`${pathname}?${query}`)
  }

  return (
    <>
      <InfoBreadcrumb currentTitle="Байршил" />
      <Page>
        <PageContent>
          <PageCard
            title="Байршлын жагсаалт"
            description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав."
            actions={[
              <LinkedCreateButton key={0} text="Шинэ байршил үүсгэх" href="/infos/locations/create" />,
            ]}
          >
            <LocationList
              params={parsedFilter.data}
              filter={
                <SearchWithOptions
                  key={0}
                  options={[
                    { key: "Name", title: "Нэр" },
                    { key: "CustomerCode", title: "Харилцагчийн код" },
                    { key: "CustomerName", title: "Харилцагчийн нэр" },
                    { key: "CustomerParentName", title: "Харилцагчийн овог" },
                    { key: "CustomerRegistryNumber", title: "Харилцагчийн РД" },
                    { key: "CustomerPhone", title: "Харилцагчийн утас" },
                  ]}
                  filterData={{
                    searchTerm: parsedFilter.data.searchTerm,
                    searchBy: parsedFilter.data.searchBy ?? "",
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

export default LocationsPage
