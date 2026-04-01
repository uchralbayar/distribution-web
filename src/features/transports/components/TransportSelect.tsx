import { useTransports } from "../hooks/useTransports"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import React from "react"

export interface TransportSelectrops {
  name?: string | undefined
  value?: string | undefined
  onChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
}

const TransportSelect = React.forwardRef<HTMLElement, TransportSelectrops>(
  ({ name, value, onChange, disabled, defaultValue, className }, ref) => {
    const { isLoading, error, data } = useTransports(false)

    if (error) {
      return <div>Error message: {error.message}</div>
    }

    if (isLoading) {
      return <div>Loading...</div>
    }

    return (
      <Select
        name={name}
        value={value}
        onValueChange={onChange}
        disabled={disabled}
        defaultValue={defaultValue}
      >
        <SelectTrigger className={className}>
          <SelectValue placeholder="Сонгоно уу..." />
        </SelectTrigger>
        <SelectContent className={className}>
          <SelectGroup>
            {data?.map((transport, index) => (
              <SelectItem value={transport.id} key={index}>
                <b>{transport.number}</b> ({transport.tonnage}кг) - {transport.driverName}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    )
  }
)
TransportSelect.displayName = "TransportSelect"

export default TransportSelect
