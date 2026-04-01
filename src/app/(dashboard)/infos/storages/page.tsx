"use client"

import InfoBreadcrumb from "../breadcrumb"
import { useFilterState } from "@/hooks/useFilterState"
import { CreateStorageButton } from "@/modules/masterdata/storages/components/storage-actions/create-storage-button"
import { StorageList } from "@/modules/masterdata/storages/components/storage-list"
import {
  StorageFilterParams,
  fromUrl,
  toUrl,
} from "@/modules/masterdata/storages/components/storage-list/filters/schema"
import { useGetStorages } from "@/modules/masterdata/storages/hooks/useGetStorages"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"

export default function StoragesPage() {
  const { params, setQuery } = useFilterState<StorageFilterParams>(fromUrl, toUrl)
  const { isLoading, error, data, refetch } = useGetStorages(params)

  return (
    <>
      <InfoBreadcrumb currentTitle="Байршил" />
      <Page>
        <PageContent>
          <PageCard
            title="Байршлын жагсаалт"
            description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав."
            actions={[<CreateStorageButton key={0} onSaved={refetch} />]}
          >
            <StorageList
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
