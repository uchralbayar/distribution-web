"use client"

import { useFilterState } from "@/hooks/useFilterState"
import { useGetGoodsIssues } from "@/modules/inventory/goods-issues/data/use-cases/queries/useGetGoodsIssues"
import { ExportGoodsIssuesButton } from "@/modules/inventory/goods-issues/ui/buttons/ExportGoodsIssuesButton"
import { PrintGoodsIssuesButton } from "@/modules/inventory/goods-issues/ui/buttons/PrintGoodsIssuesButton"
import { GoodsIssueConstants } from "@/modules/inventory/goods-issues/ui/constants"
import { GoodsIssueList } from "@/modules/inventory/goods-issues/ui/list"
import { GoodsIssueFilterParams } from "@/modules/inventory/goods-issues/ui/list/filters/schema"
import { fromUrl, toUrl } from "@/modules/inventory/goods-issues/ui/list/filters/utils"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"

export default function GoodsIssuesPage() {
  const { params, setQuery } = useFilterState<GoodsIssueFilterParams>(fromUrl, toUrl)
  const { isLoading, error, data } = useGetGoodsIssues(params)
  return (
    <Page>
      <PageCard
        title={GoodsIssueConstants.texts.list.title}
        description={GoodsIssueConstants.texts.list.description}
        actions={[
          <ExportGoodsIssuesButton filterParams={params} key={0} />,
          <PrintGoodsIssuesButton filterParams={params} key={1} />,
        ]}
      >
        <GoodsIssueList
          filterParams={params}
          onFilterParamsChange={setQuery}
          data={data}
          isLoading={isLoading}
          error={error}
        />
      </PageCard>
    </Page>
  )
}
