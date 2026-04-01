"use client"

import TariffList from "@/features/tariffs/components/tariff-list"
import { TariffFilterForm } from "@/features/tariffs/components/tariff-list/filter/tariff-filter-form"
import {
  getTariffFilterQuery,
  TariffFilterParams,
  TariffFilterSchema,
} from "@/features/tariffs/components/tariff-list/filter/tariff-filter-schema"
import { LinkedCreateButton } from "@/shared/buttons/linked-create-button"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

const TariffsPage = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const parsedFilter = TariffFilterSchema.safeParse({
    beginDate: searchParams.get("begin_date") || undefined,
    endDate: searchParams.get("end_date") || undefined,
    searchTerm: searchParams.get("search_term") || undefined,
    types: searchParams.getAll("types")?.map((type) => Number(type)) || undefined,
    priorities: searchParams.getAll("priorities")?.map((priority) => Number(priority)) || undefined,
    page: searchParams.get("page") || undefined,
    pageSize: searchParams.get("page_size") || undefined,
  })

  if (!parsedFilter.success) {
    throw new Error(parsedFilter.error.message)
  }

  const handleChange = (params: TariffFilterParams) => {
    var query = getTariffFilterQuery(params, "url")
    router.replace(`${pathname}?${query}`)
  }

  return (
    <Page>
      <PageContent>
        <PageCard
          title="Тарифын жагсаалт"
          description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав."
          actions={[<LinkedCreateButton key={0} text="Шинэ тариф бүртгэх" href="/tariffs/create" />]}
        >
          <TariffList
            filterParams={parsedFilter.data}
            filter={<TariffFilterForm key={0} value={parsedFilter.data} onChange={handleChange} />}
          />
        </PageCard>
      </PageContent>
    </Page>
  )
}

export default TariffsPage
