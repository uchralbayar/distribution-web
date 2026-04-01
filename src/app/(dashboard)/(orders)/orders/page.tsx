"use client"

import { useFilterState } from "@/hooks/useFilterState"
import { ExportOrderListButton } from "@/modules/orders/orders/components/order-actions/ExportOrderListButton"
import { CreateOrderDropdownButton } from "@/modules/orders/orders/components/order-actions/create-order-dropdown-button"
import { OrderList } from "@/modules/orders/orders/components/order-list"
import {
  fromUrl,
  toUrl,
  type OrderFilterParams,
} from "@/modules/orders/orders/components/order-list/filters/schema"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"

export default function OrdersPage() {
  const { params, setQuery } = useFilterState<OrderFilterParams>(fromUrl, toUrl)
  return (
    <Page>
      <PageContent>
        <PageCard
          title="Захиалгын жагсаалт"
          description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав."
          actions={[
            <ExportOrderListButton key={0} filterParams={params} />,
            <CreateOrderDropdownButton key={1} />,
          ]}
        >
          <OrderList params={params} onParamsChange={setQuery} />
        </PageCard>
      </PageContent>
    </Page>
  )
}
