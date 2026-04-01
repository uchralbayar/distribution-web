"use client"

import InfoBreadcrumb from "../breadcrumb"
import ProductGroupList from "@/features/infos/product-groups/components/product-group-list"
import {
  getProductGroupFilterParams,
  getProductGroupFilterQuery,
} from "@/features/infos/product-groups/components/product-group-list/filters/schema"
import { useGetProductGroups } from "@/features/infos/product-groups/hooks/useGetProductGroups"
import { LinkedCreateButton } from "@/shared/buttons/linked-create-button"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

const ProductGroupsPage = () => {
  const router = useRouter()
  const pathname = usePathname()
  const filterParams = getProductGroupFilterParams(useSearchParams())
  const { isLoading, error, data, refetch } = useGetProductGroups("")
  return (
    <>
      <InfoBreadcrumb currentTitle="Барааны бүлэг" />
      <Page>
        <PageContent>
          <PageCard
            title="Барааны бүлгийн жагсаалт"
            description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав."
            actions={[
              <LinkedCreateButton
                key={0}
                text="Шинэ барааны бүлэг үүсгэх"
                href="/infos/product-groups/create"
              />,
            ]}
          >
            <ProductGroupList
              filterParams={filterParams}
              data={data}
              isLoading={isLoading}
              error={error}
              onFilterChanged={(params) =>
                router.replace(`${pathname}?${getProductGroupFilterQuery(params)}`)
              }
              onDataChanged={refetch}
            />
          </PageCard>
        </PageContent>
      </Page>
    </>
  )
}

export default ProductGroupsPage
