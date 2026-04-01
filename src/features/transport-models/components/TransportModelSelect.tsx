import useTransportModels from "../hooks/useTransportModels"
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
  value?: string | undefined
  onValueChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
}

const TransportModelSelect: React.FC<IProps> = ({
  name,
  value,
  onValueChange,
  disabled,
  defaultValue,
  className,
}) => {
  const { isLoading, error, data } = useTransportModels()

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
      onValueChange={onValueChange}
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
              {transport.name}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

export default TransportModelSelect
