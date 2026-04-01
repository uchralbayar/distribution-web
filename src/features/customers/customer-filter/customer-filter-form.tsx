// Ensure this is the very first line in your file
"use client"

import { CustomerFilterParams } from "./customer-filter-schema"
import { DatePickerWithRange } from "@/components/date-picker-with-range"
import { Search } from "@/components/search"
import { useEffect, useState } from "react"
import { useDebouncedCallback } from "use-debounce"

type Props = {
  filterParams: CustomerFilterParams
  onChange: (filterParams: CustomerFilterParams) => void
}

export const CustomerFilterForm: React.FC<Props> = ({ filterParams, onChange }) => {
  const [params, setParams] = useState<CustomerFilterParams>(filterParams)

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
        placeholder="Харилцагчийн код, нэр, утсаар хайна уу..."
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
    </div>
  )
}
