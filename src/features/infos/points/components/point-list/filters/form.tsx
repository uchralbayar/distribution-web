import { PointFilterParams } from "./schema"
import { Search } from "@/components/search"
import { useEffect, useState } from "react"
import { useDebouncedCallback } from "use-debounce"

type Props = {
  filterParams: PointFilterParams
  onChange: (filterParams: PointFilterParams) => void
}

export const PointFilterForm: React.FC<Props> = ({ filterParams, onChange }) => {
  const [params, setParams] = useState<PointFilterParams>(filterParams)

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
        placeholder="Нэр, харилцагчийн код, нэр, утас, регистрийн дугаараар хайна уу..."
        onChange={(value) => handleChange("searchTerm", value)}
        defaultValue={params.searchTerm}
        className="w-[450px] xl:w-[450px]"
      />
    </div>
  )
}
