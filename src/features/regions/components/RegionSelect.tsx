import useGetRegions from "../hooks/useGetRegions"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import React from "react"

interface RegionSelectrops {
  name?: string | undefined
  value?: string | undefined
  onChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
}

const RegionSelect = React.forwardRef<HTMLElement, RegionSelectrops>(
  ({ name, value, onChange, disabled, defaultValue, className }, ref) => {
    const { isLoading, error, data } = useGetRegions()

    if (error) {
      return <div>Error message: {error.message}</div>
    }

    if (isLoading) {
      return <div>Loading...</div>
    }

    return (
      <Select
        value={value}
        name={name}
        onValueChange={onChange}
        disabled={disabled}
        defaultValue={defaultValue}
      >
        <SelectTrigger className={className}>
          <SelectValue placeholder="Сонгоно уу..." />
        </SelectTrigger>
        <SelectContent className={className}>
          <SelectGroup>
            {data?.map((region, index) => (
              <SelectItem value={region.id} key={index}>
                {region.code} - {region.name}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    )
  }
)
RegionSelect.displayName = "RegionSelect"

export default RegionSelect
