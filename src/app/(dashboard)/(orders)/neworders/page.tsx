"use client"

import { useFilterState } from "@/hooks/useFilterState"
import { useGetOrders } from "@/modules/orders/neworders/data/use-cases/queries/useGetOrders"
import { OrderConstants } from "@/modules/orders/neworders/ui/constants"
import { CreateOrderDropdownButton } from "@/modules/orders/neworders/ui/dialogs/triggers/create-order-dropdown-button"
import { OrderList } from "@/modules/orders/neworders/ui/list"
import { OrderFilterParams } from "@/modules/orders/neworders/ui/list/filters/schema"
import { fromUrl, toUrl } from "@/modules/orders/neworders/ui/list/filters/utils"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"

export default function OrdersPage() {
  const { params, setQuery } = useFilterState<OrderFilterParams>(fromUrl, toUrl)
  const { isLoading, error, data } = useGetOrders(params)
  return (
    <Page>
      <PageContent>
        <PageCard
          title={OrderConstants.texts.list.title}
          description={OrderConstants.texts.list.description}
          actions={CreateOrderDropdownButton()}
        >
          <OrderList
            filterParams={params}
            onFilterParamsChange={setQuery}
            data={data}
            isLoading={isLoading}
            error={error}
          />
        </PageCard>
      </PageContent>
    </Page>
  )
}
