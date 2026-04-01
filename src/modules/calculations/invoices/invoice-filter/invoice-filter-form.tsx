import { InvoiceStatusAdapter } from "../../constants/InvoiceStatusAdapter"
import { InvoiceFilterParams } from "./invoice-filter-schema"
import { DatePickerWithRange } from "@/components/date-picker-with-range"
import { LookupFacet } from "@/components/lookup"
import { Search } from "@/components/search"
import { DivisionAdapter } from "@/modules/masterdata/divisions/ui/lookup/DivisionAdapter"
import { useEffect, useState } from "react"
import { useDebouncedCallback } from "use-debounce"

type Props = {
  filterParams: InvoiceFilterParams
  onChange: (filterParams: InvoiceFilterParams) => void
}

export const InvoiceFilterForm: React.FC<Props> = ({ filterParams, onChange }) => {
  const [params, setParams] = useState<InvoiceFilterParams>(filterParams)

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
        placeholder="Нэхэмжлэхийн дугаар, утгаар хайна уу..."
        onChange={(value) => handleChange("searchTerm", value)}
        defaultValue={params.searchTerm}
        className="w-[350px] xl:w-[400px]"
      />
      <DatePickerWithRange
        onChange={(value) => {
          handleChange("beginDate", value?.from, "endDate", value?.to)
        }}
        defaultValue={{ from: params.beginDate, to: params.endDate }}
      />
      <LookupFacet
        adapter={DivisionAdapter}
        value={params.division_ids}
        onChange={(value) => handleChange("division_ids", value)}
        multiple
      />
      <LookupFacet
        adapter={InvoiceStatusAdapter}
        value={params.statuses}
        onChange={(value) => handleChange("statuses", value)}
        multiple
      />
    </div>
  )
}
