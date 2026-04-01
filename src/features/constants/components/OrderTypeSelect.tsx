import useGetOrderTypes from "../hooks/useGetOrderTypes"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import React, { useState } from "react"

interface OrderTypeSelectProps {
  name?: string | undefined
  value?: string | undefined
  onChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
}

const OrderTypeSelect = React.forwardRef<HTMLElement, OrderTypeSelectProps>(
  ({ name, value, onChange, disabled, defaultValue, className }, ref) => {
    const { isLoading, error, data } = useGetOrderTypes()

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
OrderTypeSelect.displayName = "OrderTypeSelect"

export default OrderTypeSelect
