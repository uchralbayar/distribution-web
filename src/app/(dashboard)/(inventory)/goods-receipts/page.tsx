"use client"

import { ExportGoodsReceiptListButton } from "@/modules/inventory/goods-receipts/export-goods-receipt-list/ExportGoodsReceiptListButton"
import { GoodsReceiptFilterForm } from "@/modules/inventory/goods-receipts/goods-receipt-filter/goods-receipt-filter-form"
import {
  getGoodsReceiptFilterQuery,
  GoodsReceiptFilterParams,
  GoodsReceiptFilterSchema,
} from "@/modules/inventory/goods-receipts/goods-receipt-filter/goods-receipt-filter-schama"
import GoodsReceiptList from "@/modules/inventory/goods-receipts/goods-receipt-list"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

const GoodsReceiptsPage = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const parsedFilter = GoodsReceiptFilterSchema.safeParse({
    beginDate: searchParams.get("begin_date") || undefined,
    endDate: searchParams.get("end_date") || undefined,
    searchTerm: searchParams.get("search_term") || undefined,
    statuses: searchParams.getAll("statuses")?.map((status) => Number(status)) || undefined,
    brand_ids: searchParams.getAll("brand_ids")?.map((id) => id) || undefined,
    storage_ids: searchParams.getAll("storage_ids")?.map((id) => id) || undefined,
    from_storage_ids: searchParams.getAll("from_storage_ids")?.map((id) => id) || undefined,
    vendor_ids: searchParams.getAll("vendor_ids")?.map((id) => id) || undefined,
    order_types: searchParams.getAll("order_types")?.map((types) => Number(types)) || undefined,
    movement_types: searchParams.getAll("movement_types")?.map((types) => Number(types)) || undefined,
    page: searchParams.get("page") || undefined,
    pageSize: searchParams.get("page_size") || undefined,
  })

  if (!parsedFilter.success) {
    throw new Error(parsedFilter.error.message)
  }

  const handleChange = (params: GoodsReceiptFilterParams) => {
    var query = getGoodsReceiptFilterQuery(params, "url")
    router.replace(`${pathname}?${query}`)
  }

  return (
    <Page>
      <PageCard
        title="Хүлээн авалтын жагсаалт"
        description="Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав."
        actions={[<ExportGoodsReceiptListButton filterParams={parsedFilter.data} key={0} />]}
      >
        <GoodsReceiptList
          params={parsedFilter.data}
          filter={
            <GoodsReceiptFilterForm key={0} filterParams={parsedFilter.data} onChange={handleChange} />
          }
        />
      </PageCard>
    </Page>
  )
}

export default GoodsReceiptsPage
