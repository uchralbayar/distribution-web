import useGetReturnReasonTypes from "../hooks/useGetReturnReasonTypes"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import React, { useState } from "react"

interface IProps {
  name?: string | undefined
  value?: string | undefined
  onValueChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
}

const ReturnReasonTypeSelect: React.FC<IProps> = ({
  name,
  value,
  onValueChange,
  disabled,
  defaultValue,
  className,
}) => {
  const { isLoading, error, data } = useGetReturnReasonTypes()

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
      onValueChange={onValueChange}
      disabled={disabled}
      defaultValue={defaultValue}
    >
      <SelectTrigger className={className}>
        <SelectValue aria-label={value}>
          {data?.map((data, index) => (data.id.toString() == defaultValue ? data.description : ""))}
        </SelectValue>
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

export default ReturnReasonTypeSelect
