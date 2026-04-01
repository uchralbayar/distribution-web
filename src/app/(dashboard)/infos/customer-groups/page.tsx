"use client"

import InfoBreadcrumb from "../breadcrumb"
import CustomerGroupList from "@/features/infos/customer-groups/components/customer-group-list"
import {
  getCustomerGroupFilterParams,
  getCustomerGroupFilterQuery,
} from "@/features/infos/customer-groups/components/customer-group-list/filters/schema"
import { useGetCustomerGroups } from "@/features/infos/customer-groups/hooks/useGetCustomerGroups"
import { LinkedCreateButton } from "@/shared/buttons/linked-create-button"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

const CustomerGroupsPage = () => {
  const router = useRouter()
  const pathname = usePathname()
  const filterParams = getCustomerGroupFilterParams(useSearchParams())
  const { isLoading, error, data, refetch } = useGetCustomerGroups(filterParams)
  return (
    <>
      <InfoBreadcrumb currentTitle="Харилцагчийн бүлэг" />
      <Page>
        <PageContent>
          <PageCard
            title="Харилцагчийн бүлгийн жагсаалт"
            description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав."
            actions={[
              <LinkedCreateButton
                key={0}
                text="Шинэ харилцагчийн бүлэг үүсгэх"
                href="/infos/customer-groups/create"
              />,
            ]}
          >
            <CustomerGroupList
              filterParams={filterParams}
              data={data}
              isLoading={isLoading}
              error={error}
              onFilterChanged={(params) =>
                router.replace(`${pathname}?${getCustomerGroupFilterQuery(params)}`)
              }
              onDataChanged={refetch}
            />
          </PageCard>
        </PageContent>
      </Page>
    </>
  )
}

export default CustomerGroupsPage
