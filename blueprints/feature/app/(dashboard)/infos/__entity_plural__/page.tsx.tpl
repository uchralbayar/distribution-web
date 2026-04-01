"use client"

import InfoBreadcrumb from "../breadcrumb"
import { useFilterState } from "@/hooks/useFilterState"
import { useGet__Entity__s } from "@/modules/masterdata/__entity_plural__/data/use-cases/queries/useGet__Entity__s"
import { __Entity__Constants } from "@/modules/masterdata/__entity_plural__/ui/constants"
import { Create__Entity__Button } from "@/modules/masterdata/__entity_plural__/ui/dialogs/triggers/create-__entity_singular__-button"
import { __Entity__List } from "@/modules/masterdata/__entity_plural__/ui/list"
import { __Entity__FilterParams } from "@/modules/masterdata/__entity_plural__/ui/list/filters/schema"
import { fromUrl, toUrl } from "@/modules/masterdata/__entity_plural__/ui/list/filters/utils"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"

export default function __Entities__Page() {
  const { params, setQuery } = useFilterState<__Entity__FilterParams>(fromUrl, toUrl)
  const { isLoading, error, data } = useGet__Entity__s(params)
  return (
    <>
      <InfoBreadcrumb currentTitle={__Entity__Constants.texts.list.breadcrumb} />
      <Page>
        <PageContent>
          <PageCard
            title={__Entity__Constants.texts.list.title}
            description={__Entity__Constants.texts.list.description}
            actions={Create__Entity__Button({})}
          >
            <__Entity__List
              filterParams={params}
              onFilterParamsChange={setQuery}
              data={data}
              isLoading={isLoading}
              error={error}
            />
          </PageCard>
        </PageContent>
      </Page>
    </>
  )
}

