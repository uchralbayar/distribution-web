import { ProductBarcodeFilterParams } from "./product-filter-schema"
import { Search } from "@/components/search"
import { useEffect, useState } from "react"
import { useDebouncedCallback } from "use-debounce"

type Props = {
  filterParams: ProductBarcodeFilterParams
  onChange: (filterParams: ProductBarcodeFilterParams) => void
}

export const ProductBarcodeFilterForm: React.FC<Props> = ({ filterParams, onChange }) => {
  const [params, setParams] = useState<ProductBarcodeFilterParams>(filterParams)

  const debouncedOnChange = useDebouncedCallback((updatedParams) => {
    onChange(updatedParams)
  }, 500)

  useEffect(() => {
    debouncedOnChange(params)
  }, [params])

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
        placeholder="Барааны код, нэр, баркодоор хайна уу..."
        onChange={(value) => handleChange("searchTerm", value)}
        defaultValue={params.searchTerm}
      />
    </div>
  )
}
