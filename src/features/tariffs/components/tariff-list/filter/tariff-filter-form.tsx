import { PriorityFacetedFilter } from "./faceted-filters/priority-faceted-filter"
import { SaleTypeFacetedFilter } from "./faceted-filters/sale-type-faceted-filter"
import { TariffTypeFacetedFilter } from "./faceted-filters/tariff-type-faceted-filter"
import { TariffFilterParams } from "./tariff-filter-schema"
import { DatePickerWithRange } from "@/components/date-picker-with-range"
import { Search } from "@/components/search"
import { useEffect, useState } from "react"
import { useDebouncedCallback } from "use-debounce"

type Props = {
  value: TariffFilterParams
  onChange: (value: TariffFilterParams) => void
}

export const TariffFilterForm: React.FC<Props> = ({ value, onChange }) => {
  const [params, setParams] = useState<TariffFilterParams>(value)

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
    <div className="flex items-center gap-4">
      <Search
        placeholder="Тарифаар хайна уу..."
        onChange={(value) => handleChange("searchTerm", value)}
        defaultValue={params.searchTerm}
        className="w-[300px] xl:w-[350px]"
      />
      <DatePickerWithRange
        onChange={(value) => {
          handleChange("beginDate", value?.from, "endDate", value?.to)
        }}
        defaultValue={{ from: params.beginDate, to: params.endDate }}
      />
      <TariffTypeFacetedFilter value={params.types} onChange={(value) => handleChange("types", value)} />
      <SaleTypeFacetedFilter
        value={params.saleTypes}
        onChange={(value) => handleChange("saleTypes", value)}
      />
      <PriorityFacetedFilter
        value={params.priorities}
        onChange={(value) => handleChange("priorities", value)}
      />
    </div>
  )
}
