"use client"

import InfoBreadcrumb from "../breadcrumb"
import { useFilterState } from "@/hooks/useFilterState"
import { CreateEmployeeButton } from "@/modules/masterdata/employees/components/employee-actions/create-employee-button"
import { EmployeeList } from "@/modules/masterdata/employees/components/employee-list"
import {
  EmployeeFilterParams,
  fromUrl,
  toUrl,
} from "@/modules/masterdata/employees/components/employee-list/filters/schema"
import { useGetEmployees } from "@/modules/masterdata/employees/hooks/useGetEmployees"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"

export default function EmployeesPage() {
  const { params, setQuery } = useFilterState<EmployeeFilterParams>(fromUrl, toUrl)
  const { isLoading, error, data, refetch } = useGetEmployees(params)

  return (
    <>
      <InfoBreadcrumb currentTitle="Ажилтан" />
      <Page>
        <PageContent>
          <PageCard
            title="Ажилтны жагсаалт"
            description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав."
            actions={[<CreateEmployeeButton key={0} onSaved={refetch} />]}
          >
            <EmployeeList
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
