"use client"

import InfoBreadcrumb from "../breadcrumb"
import RefreshButton from "@/components/RefreshButton"
import { useFilterState } from "@/hooks/useFilterState"
import { BarcodeList } from "@/modules/masterdata/barcodes/components/barcode-list"
import {
  BarcodeFilterParams,
  fromUrl,
  toUrl,
} from "@/modules/masterdata/barcodes/components/barcode-list/filters/schema"
import IntegrateBarcodeButton from "@/modules/masterdata/barcodes/components/barcode-list/integrate-button/integrate-barcode-button"
import { CreateBarcodeButton } from "@/modules/masterdata/barcodes/components/barcode-actions/create-barcode-button"
import { useGetBarcodes } from "@/modules/masterdata/barcodes/hooks/useGetBarcodes"
import { LinkedCreateButton } from "@/shared/buttons/linked-create-button"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"

export default function BarcodesPage() {
  const { params, setQuery } = useFilterState<BarcodeFilterParams>(fromUrl, toUrl)
  const { isLoading, error, data, refetch } = useGetBarcodes(params)

  return (
    <>
      <InfoBreadcrumb currentTitle="Баркод" />
      <Page>
        <PageContent>
          <PageCard
            title="Баркодын жагсаалт"
            description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав."
            actions={[
              <IntegrateBarcodeButton key={0} onBarcodeIntegrated={refetch} />,
              <RefreshButton key={1} disabled={isLoading} onRefresh={() => refetch()} />,
              <CreateBarcodeButton key={2} onSaved={refetch} />,
            ]}
          >
            <BarcodeList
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
