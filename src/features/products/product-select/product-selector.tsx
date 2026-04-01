import ProductSelectorContent from "./product-selector-content"
import { ProductSelectorFilter } from "./product-selector-filter"
import { ProductSelectorResponse } from "./product-selector-response"
import { useGetProductsForSelector } from "./useGetProductsForSelector"
import { Select, SelectContent, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"
import React, { useEffect, useState } from "react"

interface ProductSelectorProps {
  name?: string | undefined
  value?: string | undefined
  onChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
}

const ProductSelector = React.forwardRef<HTMLElement, ProductSelectorProps>(
  ({ name, value, onChange, disabled, defaultValue, className }, ref) => {
    const [selectedItem, setSelectedItem] = useState<ProductSelectorResponse | null>(null)
    const [isOpen, setIsOpen] = useState(false)
    const [isFirstTime, setIsFirstTime] = useState(true)

    const [filterData, setFilterData] = useState<ProductSelectorFilter>({
      searchTerm: "",
      searchBy: "Sku",
      page: 1,
      pageSize: 10,
    })

    const { isLoading, error, data, mutateAsync } = useGetProductsForSelector()

    useEffect(() => {
      mutateAsync({
        ...filterData,
        selectedValue: isFirstTime ? value : undefined,
      }).then((data) => {
        if (!isFirstTime) {
          return
        }
        const selectedItem = data.items.find((x) => x.id == value)
        if (selectedItem) {
          setSelectedItem(selectedItem)
        }
      })

      if (isFirstTime) {
        setIsFirstTime(false)
      }
    }, [filterData])

    return (
      <Select
        value={value}
        name={name}
        disabled={disabled}
        defaultValue={defaultValue}
        open={isOpen}
        onOpenChange={setIsOpen}
      >
        <SelectTrigger className="text-left">
          <SelectValue>
            {selectedItem
              ? selectedItem.name
              : data?.items.find((x) => x.id == value)?.name ??
                (isLoading ? "Loading..." : "Сонгоно уу...")}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className={cn("h-full max-h-80", className)}>
          <ProductSelectorContent
            selectedItem={selectedItem!}
            onSelectedItemChange={(item: ProductSelectorResponse) => {
              setSelectedItem(item)
              setIsOpen(false)
              if (onChange) {
                onChange(item.id)
              }
            }}
            filterData={filterData}
            filterChange={(params) => setFilterData(params)}
            isLoading={isLoading}
            error={error}
            data={data}
          />
        </SelectContent>
      </Select>
    )
  }
)
ProductSelector.displayName = "ProductSelector"

export default ProductSelector
