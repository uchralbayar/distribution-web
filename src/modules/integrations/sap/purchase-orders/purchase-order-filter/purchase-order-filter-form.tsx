import { PurchaseOrderFilterParams } from "./purchase-order-filter-schema"
import { DatePickerWithRange } from "@/components/date-picker-with-range"
import { LookupFacet } from "@/components/lookup"
import { Search } from "@/components/search"
import { SendStatusAdapter } from "@/modules/integrations/constants/SendStatusAdapter"
import { StorageAdapter } from "@/modules/masterdata/storages/lookup/StorageAdapter"
import { useEffect, useState } from "react"
import { useDebouncedCallback } from "use-debounce"

type Props = {
  filterParams: PurchaseOrderFilterParams
  onChange: (filterParams: PurchaseOrderFilterParams) => void
}

export const PurchaseOrderFilterForm: React.FC<Props> = ({ filterParams, onChange }) => {
  const [params, setParams] = useState<PurchaseOrderFilterParams>(filterParams)

  useEffect(() => {
    debounced(params)
  }, [params])

  const debounced = useDebouncedCallback((value) => {
    onChange(value)
  }, 500)

  const handleChange = (name: string, value: any, name2?: string, value2?: any) => {
    if (name2) {
      setParams({
        ...params,
        [name]: value,
        [name2]: value2,
      })

      return
    }

    setParams({
      ...params,
      [name]: value,
    })
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <Search
        placeholder="Дугаараар хайна уу..."
        onChange={(value) => handleChange("searchTerm", value)}
        defaultValue={params.searchTerm}
        className="w-[350px] xl:w-[350px]"
      />
      <DatePickerWithRange
        onChange={(value) => {
          handleChange("beginDate", value?.from, "endDate", value?.to)
        }}
        defaultValue={{ from: params.beginDate, to: params.endDate }}
      />
      <LookupFacet
        adapter={StorageAdapter}
        value={params.storage_ids}
        onChange={(value) => handleChange("storage_ids", value)}
        multiple
      />
      <LookupFacet
        title="Бэлтгэх байршил"
        adapter={StorageAdapter}
        value={params.from_storage_ids}
        onChange={(value) => handleChange("from_storage_ids", value)}
        multiple
      />
      <LookupFacet
        adapter={SendStatusAdapter}
        value={params.send_statuses}
        onChange={(value) => handleChange("send_statuses", value)}
        multiple
      />
    </div>
  )
}
