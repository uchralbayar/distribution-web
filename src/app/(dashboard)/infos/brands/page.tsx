"use client"

import InfoBreadcrumb from "../breadcrumb"
import BrandList from "@/features/infos/brands/components/brand-list"
import {
  getBrandFilterParams,
  getBrandFilterQuery,
} from "@/features/infos/brands/components/brand-list/filters/schema"
import { useGetBrands } from "@/features/infos/brands/hooks/useGetBrands"
import { LinkedCreateButton } from "@/shared/buttons/linked-create-button"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

const BrandsPage = () => {
  const router = useRouter()
  const pathname = usePathname()
  const filterParams = getBrandFilterParams(useSearchParams())
  const { isLoading, error, data, refetch } = useGetBrands(filterParams)
  return (
    <>
      <InfoBreadcrumb currentTitle="Бренд" />
      <Page>
        <PageContent>
          <PageCard
            title="Брендийн жагсаалт"
            description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав."
            actions={[<LinkedCreateButton key={0} text="Шинэ бренд үүсгэх" href="/infos/brands/create" />]}
          >
            <BrandList
              filterParams={filterParams}
              data={data}
              isLoading={isLoading}
              error={error}
              onFilterChanged={(params) => router.replace(`${pathname}?${getBrandFilterQuery(params)}`)}
              onDataChanged={refetch}
            />
          </PageCard>
        </PageContent>
      </Page>
    </>
  )
}

export default BrandsPage
