"use client"

import { GoodsIssueConstants } from "../../constants"
import { GoodsIssueFilterParams } from "./schema"
import { resetKeys } from "./utils"
import { CheckboxWithLabel } from "@/components/checkbox-with-label"
import { DatePickerWithRange } from "@/components/date-picker-with-range"
import { LookupFacet } from "@/components/lookup"
import { SearchTerm } from "@/components/search-term"
import { useFilterForm } from "@/hooks/useFilterForm"
import { toISO } from "@/lib/date-range"
import { GoodsIssueStatusAdapter } from "@/modules/inventory/constants/GoodsIssueStatusAdapter"
import { AimagAdapter } from "@/modules/masterdata/address/lookup/AimagAdapter"
import { BagAdapter } from "@/modules/masterdata/address/lookup/BagAdapter"
import { SoumAdapter } from "@/modules/masterdata/address/lookup/SoumAdapter"
import { BrandAdapter } from "@/modules/masterdata/brands/lookup/BrandAdapter"
import { DivisionAdapter } from "@/modules/masterdata/divisions/ui/lookup/DivisionAdapter"
import { GoodsPreparerAdapter } from "@/modules/masterdata/employees/lookup/GoodsPreparerAdapter"
import { StorageAdapter } from "@/modules/masterdata/storages/lookup/StorageAdapter"
import { MovementTypeAdapter } from "@/modules/orders/constants/MovementTypeAdapter"
import { OrderTypeAdapter } from "@/modules/orders/constants/OrderTypeAdapter"

type Props = {
  value: GoodsIssueFilterParams
  onChange: (params: GoodsIssueFilterParams) => void
}

export function GoodsIssueFilterForm({ value, onChange }: Props) {
  const { params, setField, setMany } = useFilterForm<GoodsIssueFilterParams>(value, onChange, {
    resetKeys,
  })
  return (
    <div className="flex flex-wrap items-center gap-4">
      <SearchTerm
        value={params.search_term}
        placeholder={GoodsIssueConstants.texts.list.filters.searchTerm}
        onChange={(v) => setField("search_term", v)}
      />
      <DatePickerWithRange
        onChange={(value) => {
          setMany({ begin_date: toISO(value?.from), end_date: toISO(value?.to) } as any)
        }}
        defaultValue={{
          from: params.begin_date ? new Date(params.begin_date) : undefined,
          to: params.end_date ? new Date(params.end_date) : undefined,
        }}
      />
      <LookupFacet
        adapter={BrandAdapter}
        value={params.brand_ids}
        onChange={(value) => setField("brand_ids", value)}
        multiple
      />
      <LookupFacet
        title="Бэлтгэх байршил"
        adapter={StorageAdapter}
        value={params.from_storage_ids}
        onChange={(value) => setField("from_storage_ids", value)}
        multiple
      />
      <LookupFacet
        adapter={GoodsPreparerAdapter}
        value={params.goods_preparer_ids}
        onChange={(value) => setField("goods_preparer_ids", value)}
        multiple
      />
      <LookupFacet
        title="Бэлтгэн нийлүүлэгч"
        adapter={DivisionAdapter}
        value={params.vendor_ids}
        onChange={(value) => setField("vendor_ids", value)}
        multiple
      />
      <LookupFacet
        adapter={AimagAdapter}
        value={params.aimag_ids}
        onChange={(value) => setField("aimag_ids", value)}
        multiple
      />
      <LookupFacet
        adapter={SoumAdapter}
        value={params.soum_ids}
        onChange={(value) => setField("soum_ids", value)}
        extra={{ aimag_ids: params.aimag_ids }}
        multiple
      />
      <LookupFacet
        adapter={BagAdapter}
        value={params.bag_ids}
        onChange={(value) => setField("bag_ids", value)}
        extra={{ soum_ids: params.soum_ids }}
        multiple
      />
      <LookupFacet
        title="Захиалгын төрөл"
        adapter={OrderTypeAdapter}
        value={params.order_types}
        onChange={(value) => setField("order_types", value)}
        multiple
      />
      <LookupFacet
        adapter={MovementTypeAdapter}
        value={params.movement_types}
        onChange={(value) => setField("movement_types", value)}
        multiple
      />
      <LookupFacet
        title="Захиалгын үүсгэсэн байршил"
        adapter={StorageAdapter}
        value={params.order_created_by_storage_ids}
        onChange={(value) => setField("order_created_by_storage_ids", value)}
        multiple
      />
      <LookupFacet
        adapter={GoodsIssueStatusAdapter}
        value={params.statuses}
        onChange={(value) => setField("statuses", value)}
        multiple
      />
      <CheckboxWithLabel
        title="Шууд бараа бэлтгэсэн болох эсэх"
        checked={!!params.is_prepared_immediately}
        onCheckedChange={(v) => setField("is_prepared_immediately", v === true)}
      />
    </div>
  )
}
