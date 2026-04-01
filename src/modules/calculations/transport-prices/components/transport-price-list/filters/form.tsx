import { TransportPriceFilterParams } from "./schema"
import { resetKeys } from "./utils"
import { DatePickerWithRange } from "@/components/date-picker-with-range"
import { LookupFacet } from "@/components/lookup"
import { useFilterForm } from "@/hooks/useFilterForm"
import { toISO } from "@/lib/date-range"
import { OrderTypeAdapter } from "@/modules/orders/constants/OrderTypeAdapter"
import { PriorityAdapter } from "@/modules/orders/constants/PriorityAdapter"

interface IProps {
  value: TransportPriceFilterParams
  onChange: (params: TransportPriceFilterParams) => void
}

export default function TransportPriceFilterForm({ value, onChange }: Readonly<IProps>) {
  const { params, setField, setMany } = useFilterForm<TransportPriceFilterParams>(value, onChange, {
    resetKeys,
  })

  return (
    <div className="flex items-center gap-4">
      <DatePickerWithRange
        onChange={(value) => setMany({ begin_date: toISO(value?.from), end_date: toISO(value?.to) })}
        defaultValue={{
          from: params.begin_date ? new Date(params.begin_date) : undefined,
          to: params.end_date ? new Date(params.end_date) : undefined,
        }}
      />
      <LookupFacet
        adapter={OrderTypeAdapter}
        value={params.order_types}
        onChange={(v) => setField("order_types", v)}
        multiple
      />
      <LookupFacet
        adapter={PriorityAdapter}
        value={params.order_priorities}
        onChange={(v) => setField("order_priorities", v)}
        multiple
      />
    </div>
  )
}
