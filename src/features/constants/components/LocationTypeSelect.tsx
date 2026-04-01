import useGetLocationTypes from "../hooks/useGetLocationTypes"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import React from "react"

interface IProps {
  name?: string | undefined
  value?: number | undefined
  onValueChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
}

const LocationTypeSelect = React.forwardRef<HTMLSelectElement, IProps>(
  ({ name, value, onValueChange, disabled, defaultValue, className }, ref) => {
    const { isLoading, error, data } = useGetLocationTypes()

    if (error) {
      return <div>Error message: {error.message}</div>
    }

    if (isLoading) {
      return <div>Loading...</div>
    }

    return (
      <Select
        value={value?.toString()}
        name={name}
        onValueChange={onValueChange}
        disabled={disabled}
        defaultValue={defaultValue}
      >
        <SelectTrigger className={className}>
          <SelectValue placeholder="Сонгоно уу..." />
        </SelectTrigger>
        <SelectContent className={className}>
          <SelectGroup>
            {data?.map((data, index) => (
              <SelectItem value={data.id.toString()} key={index}>
                {data.description}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    )
  }
)
LocationTypeSelect.displayName = "LocationTypeSelect"

export default LocationTypeSelect
