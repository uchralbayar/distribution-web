"use client"

import InfoBreadcrumb from "../breadcrumb"
import RefreshButton from "@/components/RefreshButton"
import { useFilterState } from "@/hooks/useFilterState"
import { ProductList } from "@/modules/masterdata/products/components/product-list"
import {
  ProductFilterParams,
  fromUrl,
  toUrl,
} from "@/modules/masterdata/products/components/product-list/filters/schema"
import IntegrateProductButton from "@/modules/masterdata/products/components/product-list/integrate-button/integrate-product-button"
import { useGetProducts } from "@/modules/masterdata/products/hooks/useGetProducts"
import { LinkedCreateButton } from "@/shared/buttons/linked-create-button"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"

export default function ProductsPage() {
  const { params, setQuery } = useFilterState<ProductFilterParams>(fromUrl, toUrl)
  const { isLoading, error, data, refetch } = useGetProducts(params)

  return (
    <>
      <InfoBreadcrumb currentTitle="Бараа" />
      <Page>
        <PageContent>
          <PageCard
            title="Барааны жагсаалт"
            description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав."
            actions={[
              <IntegrateProductButton key={0} onProductIntegrated={refetch} />,
              <RefreshButton key={1} disabled={isLoading} onRefresh={() => refetch()} />,
              <LinkedCreateButton key={2} text="Шинэ бараа үүсгэх" href="/infos/products/create" />,
            ]}
          >
            <ProductList
              filterParams={params}
              data={data}
              isLoading={isLoading}
              error={error}
              onFilterChanged={setQuery}
              onChanged={refetch}
            />
          </PageCard>
        </PageContent>
      </Page>
    </>
  )
}
