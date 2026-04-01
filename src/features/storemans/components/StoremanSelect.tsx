import useStoremans from "../hooks/useStoremans"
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

const StoremanSelect: React.FC<IProps> = ({
  name,
  value,
  onValueChange,
  disabled,
  defaultValue,
  className,
}) => {
  const { isLoading, error, data } = useStoremans()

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
        <SelectValue placeholder="Сонгоно уу..." />
      </SelectTrigger>
      <SelectContent className={className}>
        <SelectGroup>
          {data?.map((storeman, index) => (
            <SelectItem value={storeman.id} key={index}>
              {storeman.id}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

export default StoremanSelect
