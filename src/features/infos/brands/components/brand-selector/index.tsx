import { useGetBrandsForSelector } from "../../hooks/useGetBrandsForSelector"
import { BrandSelectorFilter } from "../../types/brand-filter-request"
import { BrandSelectorResponse } from "../../types/brand-selector-response"
import { BrandSelectorContent } from "./content"
import { FormDescription } from "@/components/ui/form"
import { Select, SelectContent, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"
import React, { useEffect, useState } from "react"

interface BrandSelectorProps {
  name?: string | undefined
  value?: string | undefined
  onChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
}

export const BrandSelector = React.forwardRef<HTMLElement, BrandSelectorProps>(
  ({ name, value, onChange, disabled, defaultValue, className }, ref) => {
    const [selectedItem, setSelectedItem] = useState<BrandSelectorResponse | null>(null)
    const [isOpen, setIsOpen] = useState(false)
    const [isFirstTime, setIsFirstTime] = useState(true)

    const [filterData, setFilterData] = useState<BrandSelectorFilter>({
      searchTerm: "",
      page: 1,
      pageSize: 10,
    })

    const { isLoading, data, error, mutateAsync } = useGetBrandsForSelector()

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

    const getProductDescription = (brand?: BrandSelectorResponse) =>
      brand ? `${brand.code} - ${brand.name}` : ""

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
              ? selectedItem.code
              : data?.items.find((x) => x.id == value)?.code ??
                (isLoading ? "Loading..." : "Сонгоно уу...")}
          </SelectValue>
        </SelectTrigger>
        <FormDescription className="text-xs italic">
          {getProductDescription(selectedItem ?? data?.items.find((x) => x.id == value))}
        </FormDescription>
        <SelectContent className={cn("h-80", className)}>
          <BrandSelectorContent
            selectedItem={selectedItem!}
            onSelectedItemChange={(item: BrandSelectorResponse) => {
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
BrandSelector.displayName = "BrandSelector"
