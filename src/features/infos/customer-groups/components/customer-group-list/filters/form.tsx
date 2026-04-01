// Ensure this is the very first line in your file
"use client"

import { CustomerGroupFilterParams } from "./schema"
import { Search } from "@/components/search"
import { useEffect, useState } from "react"
import { useDebouncedCallback } from "use-debounce"

type Props = {
  filterParams: CustomerGroupFilterParams
  onChange: (filterParams: CustomerGroupFilterParams) => void
}

export const CustomerGroupFilterForm: React.FC<Props> = ({ filterParams, onChange }) => {
  const [params, setParams] = useState<CustomerGroupFilterParams>(filterParams)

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
        placeholder="Нэрээр хайна уу..."
        onChange={(value) => handleChange("searchTerm", value)}
        defaultValue={params.searchTerm}
        className="w-[350px] xl:w-[350px]"
      />
    </div>
  )
}
