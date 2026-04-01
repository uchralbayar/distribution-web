import useGetOrderStatuses from "../hooks/useGetOrderStatuses"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { XCircle } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  name?: string | undefined
  value?: string | undefined
  onChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
}

const OrderStatusSelect: React.FC<IProps> = ({
  name,
  value,
  onChange,
  disabled,
  defaultValue,
  className,
}) => {
  const { isLoading, error, data } = useGetOrderStatuses()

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
      onValueChange={onChange}
      disabled={disabled}
      defaultValue={defaultValue}
    >
      <SelectTrigger className={className}>
        <SelectValue placeholder="Сонгоно уу..." />
      </SelectTrigger>
      <SelectContent className={className}>
        <SelectGroup>
          <SelectItem value="" key="">
            Бүх
          </SelectItem>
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

export default OrderStatusSelect
