"use client"

import InfoBreadcrumb from "../breadcrumb"
import { useFilterState } from "@/hooks/useFilterState"
import { CreateCompanyButton } from "@/modules/masterdata/companies/components/company-actions/create-company-button"
import { CompanyList } from "@/modules/masterdata/companies/components/company-list"
import {
  CompanyFilterParams,
  fromUrl,
  toUrl,
} from "@/modules/masterdata/companies/components/company-list/filters/schema"
import { useGetCompanies } from "@/modules/masterdata/companies/hooks/useGetCompanies"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"

export default function CompaniesPage() {
  const { params, setQuery } = useFilterState<CompanyFilterParams>(fromUrl, toUrl)
  const { isLoading, error, data } = useGetCompanies(params)

  return (
    <>
      <InfoBreadcrumb currentTitle="Компани" />
      <Page>
        <PageContent>
          <PageCard
            title="Компанийн жагсаалт"
            description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав."
            actions={[<CreateCompanyButton key={0} />]}
          >
            <CompanyList
              filterParams={params}
              data={data}
              isLoading={isLoading}
              error={error}
              onFilterChange={setQuery}
            />
          </PageCard>
        </PageContent>
      </Page>
    </>
  )
}
