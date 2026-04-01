import { CreatePriceSheet } from "@/modules/calculations/transport-prices/components/create-price-sheet"
import TransportPriceListDataTable from "@/modules/calculations/transport-prices/components/transport-price-list/data-table"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"

const TransportPricesPage = () => {
  return (
    <Page>
      <PageContent>
        <PageCard
          title="Тээврийн тариф"
          description="Энд тээврийн үнийн мэдээлэл харагдана."
          actions={[<CreatePriceSheet key="Create Transport Price" />]}
        >
          <TransportPriceListDataTable />
        </PageCard>
      </PageContent>
    </Page>
  )
}

export default TransportPricesPage
