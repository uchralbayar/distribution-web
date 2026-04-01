"use client"

import InfoBreadcrumb from "../breadcrumb"
import { useFilterState } from "@/hooks/useFilterState"
import { useGetDivisions } from "@/modules/masterdata/divisions/data/use-cases/queries/useGetDivisions"
import { DivisionConstants } from "@/modules/masterdata/divisions/ui/constants"
import { CreateDivisionButton } from "@/modules/masterdata/divisions/ui/dialogs/triggers/create-division-button"
import { DivisionList } from "@/modules/masterdata/divisions/ui/list"
import { DivisionFilterParams } from "@/modules/masterdata/divisions/ui/list/filters/schema"
import { fromUrl, toUrl } from "@/modules/masterdata/divisions/ui/list/filters/utils"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"

export default function DivisionsPage() {
  const { params, setQuery } = useFilterState<DivisionFilterParams>(fromUrl, toUrl)
  const { isLoading, error, data } = useGetDivisions(params)
  return (
    <>
      <InfoBreadcrumb currentTitle={DivisionConstants.texts.list.breadcrumb} />
      <Page>
        <PageContent>
          <PageCard
            title={DivisionConstants.texts.list.title}
            description={DivisionConstants.texts.list.description}
            actions={CreateDivisionButton({})}
          >
            <DivisionList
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
