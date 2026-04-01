import useGetDivisions from "../division-list/useGetDivisions"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import React from "react"

export interface DivisionSelectProps {
  name?: string | undefined
  value?: string | undefined
  onChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
}

const DivisionSelect = React.forwardRef<HTMLElement, DivisionSelectProps>(
  ({ name, value, onChange, disabled, defaultValue, className }, ref) => {
    const { isLoading, error, data } = useGetDivisions()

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
            {data?.map((division, index) => (
              <SelectItem value={division.id} key={index}>
                {division.code} - {division.name}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    )
  }
)
DivisionSelect.displayName = "DivisionSelect"

export default DivisionSelect
