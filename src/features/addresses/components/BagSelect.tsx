import useBags from "../hooks/useBags"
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
  soumId?: string | undefined
}

const BagSelect: React.FC<IProps> = ({
  name,
  value,
  onValueChange,
  disabled,
  defaultValue,
  className,
  soumId,
}) => {
  const { isLoading, error, data } = useBags(soumId ?? "")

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
          {data?.bags?.map((bag, index) => (
            <SelectItem value={bag.id} key={index}>
              {bag.name}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

export default BagSelect
