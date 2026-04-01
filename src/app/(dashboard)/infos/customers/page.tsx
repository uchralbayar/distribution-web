"use client"

import InfoBreadcrumb from "../breadcrumb"
import { useFilterState } from "@/hooks/useFilterState"
import { CustomerList } from "@/modules/masterdata/customers/components/customer-list"
import {
  CustomerFilterParams,
  fromUrl,
  toUrl,
} from "@/modules/masterdata/customers/components/customer-list/filters/schema"
import { useGetCustomers } from "@/modules/masterdata/customers/hooks/useGetCustomers"
import { CreateCustomerButton } from "@/modules/masterdata/customers/components/customer-actions/create-customer-button"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"

export default function CustomersPage() {
  const { params, setQuery } = useFilterState<CustomerFilterParams>(fromUrl, toUrl)
  const { isLoading, error, data } = useGetCustomers(params)

  return (
    <>
      <InfoBreadcrumb currentTitle="Харилцагч" />
      <Page>
        <PageContent>
          <PageCard
            title="Харилцагчийн жагсаалт"
            description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав."
            actions={[<CreateCustomerButton key={0} />]}
          >
            <CustomerList
              filterParams={params}
              data={data}
              isLoading={isLoading}
              error={error}
              onFilterChanged={setQuery}
            />
          </PageCard>
        </PageContent>
      </Page>
    </>
  )
}
