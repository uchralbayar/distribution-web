import { MovementTypeAdapter } from "../../../../constants/MovementTypeAdapter"
import { OrderStatusAdapter } from "../../../../constants/OrderStatusAdapter"
import { OrderTypeAdapter } from "../../../../constants/OrderTypeAdapter"
import { PriorityAdapter } from "../../../../constants/PriorityAdapter"
import { OrderFilterParams, resetKeys } from "./schema"
import { CheckboxWithLabel } from "@/components/checkbox-with-label"
import { DatePickerWithRange } from "@/components/date-picker-with-range"
import { LookupFacet } from "@/components/lookup"
import { SearchTerm } from "@/components/search-term"
import { useFilterForm } from "@/hooks/useFilterForm"
import { AimagAdapter } from "@/modules/masterdata/address/lookup/AimagAdapter"
import { BagAdapter } from "@/modules/masterdata/address/lookup/BagAdapter"
import { SoumAdapter } from "@/modules/masterdata/address/lookup/SoumAdapter"
import { CustomerAdapter } from "@/modules/masterdata/customers/lookup/CustomerAdapter"
import { StorageAdapter } from "@/modules/masterdata/storages/lookup/StorageAdapter"
import { DateRange } from "react-day-picker"

type Props = {
  value: OrderFilterParams
  onChange: (params: OrderFilterParams) => void
}

export function OrderFilterForm({ value, onChange }: Props) {
  const { params, setField, setMany } = useFilterForm<OrderFilterParams>(value, onChange, { resetKeys })

  const handleDateRange = (value: DateRange | undefined) => {
    const toISO = (d?: Date) => (d ? d.toLocaleDateString("en-CA") : undefined)
    setMany({ begin_date: toISO(value?.from), end_date: toISO(value?.to) } as any)
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <SearchTerm
        placeholder="Дугаар, утсаар хайна уу..."
        value={params.search_term}
        onChange={(value) => setField("search_term", value)}
      />
      <DatePickerWithRange
        onChange={handleDateRange}
        defaultValue={{
          from: params.begin_date ? new Date(params.begin_date) : undefined,
          to: params.end_date ? new Date(params.end_date) : undefined,
        }}
      />
      <LookupFacet
        adapter={OrderTypeAdapter}
        value={params.types}
        onChange={(value) => setField("types", value)}
        multiple
      />
      <LookupFacet
        adapter={MovementTypeAdapter}
        value={params.movement_types}
        onChange={(value) => setField("movement_types", value)}
        multiple
      />
      <LookupFacet
        adapter={PriorityAdapter}
        value={params.priorities}
        onChange={(value) => setField("priorities", value)}
        multiple
      />
      <LookupFacet
        adapter={CustomerAdapter}
        value={params.customer_ids}
        onChange={(value) => setField("customer_ids", value)}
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
        title="Бэлтгэх байршил"
        adapter={StorageAdapter}
        value={params.from_storage_ids}
        onChange={(value) => setField("from_storage_ids", value)}
        multiple
      />
      <LookupFacet
        title="Үүсгэсэн байршил"
        adapter={StorageAdapter}
        value={params.created_by_storage_ids}
        onChange={(value) => setField("created_by_storage_ids", value)}
        multiple
      />
      <LookupFacet
        adapter={OrderStatusAdapter}
        value={params.statuses}
        onChange={(value) => setField("statuses", value)}
        multiple
      />
      <CheckboxWithLabel
        title="Шууд бараа бэлтгэсэн болох эсэх"
        checked={!!params.is_prepared_immediately}
        onCheckedChange={(value) => setField("is_prepared_immediately", value === true)}
      />
      <CheckboxWithLabel
        title="Устгасныг харах эсэх"
        checked={!!params.include_deleted}
        onCheckedChange={(value) => setField("include_deleted", value === true)}
      />
    </div>
  )
}
