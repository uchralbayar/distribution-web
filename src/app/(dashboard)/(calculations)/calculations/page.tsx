"use client"

import { CalculationFilterForm } from "@/modules/calculations/calculations/calculation-filter/calculation-filter-form"
import {
  getCalculationFilterQuery,
  CalculationFilterParams,
  CalculationFilterSchema,
} from "@/modules/calculations/calculations/calculation-filter/calculation-filter-schema"
import CalculationList from "@/modules/calculations/calculations/calculation-list"
import { LinkedCreateButton } from "@/shared/buttons/linked-create-button"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

const CalculationsPage = () => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const parsedFilter = CalculationFilterSchema.safeParse({
    beginDate: searchParams.get("begin_date") || undefined,
    endDate: searchParams.get("end_date") || undefined,
    searchTerm: searchParams.get("search_term") || undefined,
    statuses: searchParams.getAll("statuses")?.map((status) => Number(status)) || undefined,
    page: searchParams.get("page") || undefined,
    pageSize: searchParams.get("page_size") || undefined,
  })

  if (!parsedFilter.success) {
    throw new Error(parsedFilter.error.message)
  }

  const handleChange = (params: CalculationFilterParams) => {
    var query = getCalculationFilterQuery(params, "url")
    router.replace(`${pathname}?${query}`)
  }

  return (
    <Page>
      <PageContent>
        <PageCard
          title="Тээврийн тооцооны жагсаалт"
          description="Тээврийн тооцооны ерөнхий мэдээллийг жагсаалтаар харуулав."
          actions={[
            <LinkedCreateButton key={0} text="Шинэ тээврийн тооцоо бүртгэх" href="/calculations/create" />,
          ]}
        >
          <CalculationList
            params={parsedFilter.data}
            filter={
              <CalculationFilterForm key={0} filterParams={parsedFilter.data} onChange={handleChange} />
            }
          />
        </PageCard>
      </PageContent>
    </Page>
  )
}

export default CalculationsPage
