import { EmployeeFilterParams } from "./schema"
import { Search } from "@/components/search"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useEffect, useState } from "react"
import { useDebouncedCallback } from "use-debounce"

type Props = {
  filterParams: EmployeeFilterParams
  onChange: (filterParams: EmployeeFilterParams) => void
}

export const EmployeeFilterForm: React.FC<Props> = ({ filterParams, onChange }) => {
  const [params, setParams] = useState<EmployeeFilterParams>(filterParams)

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
        placeholder="Ажилтны код, нэр, утсаар хайна уу..."
        onChange={(value) => handleChange("searchTerm", value)}
        defaultValue={params.searchTerm}
        className="w-[350px] xl:w-[350px]"
      />
      <div className="flex items-center space-x-2">
        <Switch
          id="airplane-mode"
          onCheckedChange={(checked) => handleChange("isIncludeDeleted", checked)}
          defaultChecked={params.isIncludeDeleted}
        />
        <Label htmlFor="airplane-mode">Устгасан эсэх</Label>
      </div>
    </div>
  )
}
