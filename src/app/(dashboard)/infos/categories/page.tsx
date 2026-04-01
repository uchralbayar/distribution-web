"use client"

import InfoBreadcrumb from "../breadcrumb"
import CategoryList from "@/features/infos/categories/components/category-list"
import {
  getCategoryFilterParams,
  getCategoryFilterQuery,
} from "@/features/infos/categories/components/category-list/filters/schema"
import { useGetCategories } from "@/features/infos/categories/hooks/useGetCategories"
import { LinkedCreateButton } from "@/shared/buttons/linked-create-button"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

const CategoriesPage = () => {
  const router = useRouter()
  const pathname = usePathname()
  const filterParams = getCategoryFilterParams(useSearchParams())
  const { isLoading, error, data, refetch } = useGetCategories("")
  return (
    <>
      <InfoBreadcrumb currentTitle="Ангилал" />
      <Page>
        <PageContent>
          <PageCard
            title="Ангиллын жагсаалт"
            description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав."
            actions={[
              <LinkedCreateButton key={0} text="Шинэ ангилал үүсгэх" href="/infos/categories/create" />,
            ]}
          >
            <CategoryList
              filterParams={filterParams}
              data={data}
              isLoading={isLoading}
              error={error}
              onFilterChanged={(params) => router.replace(`${pathname}?${getCategoryFilterQuery(params)}`)}
              onDataChanged={refetch}
            />
          </PageCard>
        </PageContent>
      </Page>
    </>
  )
}

export default CategoriesPage
