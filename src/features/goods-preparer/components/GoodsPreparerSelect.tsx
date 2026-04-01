import useGoodsPreparersForSelector from "../hooks/useGoodsPreparersForSelector"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import React from "react"

interface GoodsPreparerSelectrops {
  name?: string | undefined
  value?: string | undefined
  onChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
}

const GoodsPreparerSelect = React.forwardRef<HTMLElement, GoodsPreparerSelectrops>(
  ({ name, value, onChange, disabled, defaultValue, className }, ref) => {
    const { isLoading, error, data } = useGoodsPreparersForSelector()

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
            {data?.map((goodsPreparer, index) => (
              <SelectItem value={goodsPreparer.id} key={index}>
                {goodsPreparer.code} - {goodsPreparer.firstName} {goodsPreparer.lastName}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    )
  }
)
GoodsPreparerSelect.displayName = "GoodsPreparerSelect"

export default GoodsPreparerSelect
