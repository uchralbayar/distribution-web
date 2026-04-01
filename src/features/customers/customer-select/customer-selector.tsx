import CustomerSelectorContent from "./customer-selector-content"
import { CustomerSelectorFilter } from "./customer-selector-filter"
import { CustomerSelectorResponse } from "./customer-selector-response"
import { useGetCustomersForSelector } from "./useGetCustomersForSelector"
import { Select, SelectContent, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"
import React, { useEffect, useState } from "react"

interface CustomerSelectorProps {
  name?: string | undefined
  value?: string | undefined
  onChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
}

const CustomerSelector = React.forwardRef<HTMLElement, CustomerSelectorProps>(
  ({ name, value, onChange, disabled, defaultValue, className }, ref) => {
    const [selectedItem, setSelectedItem] = useState<CustomerSelectorResponse | null>(null)
    const [isOpen, setIsOpen] = useState(false)
    const [isFirstTime, setIsFirstTime] = useState(true)

    const [filterData, setFilterData] = useState<CustomerSelectorFilter>({
      searchTerm: "",
      searchColumns: "Code",
      page: 1,
      pageSize: 10,
    })

    const { isLoading, error, data, mutateAsync } = useGetCustomersForSelector()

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
        <SelectTrigger className={cn("text-left", className)}>
          <SelectValue>
            {selectedItem
              ? selectedItem.name
              : data?.items.find((x) => x.id == value)?.name ??
                (isLoading ? "Loading..." : "Сонгоно уу...")}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className={cn("h-full max-h-80", className)}>
          <CustomerSelectorContent
            selectedItem={selectedItem!}
            onSelectedItemChange={(item: CustomerSelectorResponse) => {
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
CustomerSelector.displayName = "CustomerSelector"

export default CustomerSelector
