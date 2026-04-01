"use client"

import InfoBreadcrumb from "../breadcrumb"
import { useFilterState } from "@/hooks/useFilterState"
import { useGetTransports } from "@/modules/masterdata/transports/data/use-cases/queries/useGetTransports"
import { TransportConstants } from "@/modules/masterdata/transports/ui/constants"
import { CreateTransportButton } from "@/modules/masterdata/transports/ui/dialogs/triggers/create-transport-button"
import { TransportList } from "@/modules/masterdata/transports/ui/list"
import { TransportFilterParams } from "@/modules/masterdata/transports/ui/list/filters/schema"
import { fromUrl, toUrl } from "@/modules/masterdata/transports/ui/list/filters/utils"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"

export default function TransportsPage() {
  const { params, setQuery } = useFilterState<TransportFilterParams>(fromUrl, toUrl)
  const { isLoading, error, data } = useGetTransports(params)
  return (
    <>
      <InfoBreadcrumb currentTitle={TransportConstants.texts.list.breadcrumb} />
      <Page>
        <PageContent>
          <PageCard
            title={TransportConstants.texts.list.title}
            description={TransportConstants.texts.list.description}
            actions={CreateTransportButton({})}
          >
            <TransportList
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
