import { useGetPointsForSelector } from "../../hooks/useGetPointsForSelector"
import { PointSelectorFilter } from "../../types/point-selector-filter"
import { PointSelectorResponse } from "../../types/point-selector-response"
import { PointSelectorContent } from "./content"
import { Select, SelectContent, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"
import React, { useEffect, useState } from "react"

interface PointSelectorProps {
  name?: string | undefined
  value?: string | undefined
  onChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
  customerId: string
}

export const PointSelector = React.forwardRef<HTMLElement, PointSelectorProps>(
  ({ name, value, onChange, disabled, defaultValue, className, customerId }, ref) => {
    const [selectedItem, setSelectedItem] = useState<PointSelectorResponse | null>(null)
    const [isOpen, setIsOpen] = useState(false)
    const [isFirstTime, setIsFirstTime] = useState(true)

    const [filterValue, setFilterValue] = useState<PointSelectorFilter>({
      customerId: customerId,
      searchTerm: "",
      searchBy: "Name",
      page: 1,
      pageSize: 10,
    })

    const { isLoading, error, data, mutateAsync } = useGetPointsForSelector()

    useEffect(() => {
      mutateAsync({
        ...filterValue,
        selectedValue: isFirstTime ? (customerId ? undefined : value) : undefined,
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
    }, [filterValue])

    return (
      <Select
        value={value}
        name={name}
        disabled={disabled}
        defaultValue={defaultValue}
        open={isOpen}
        onOpenChange={setIsOpen}
        defaultOpen={true}
      >
        <SelectTrigger className="text-left" disabled={data?.items.length != 0 ? false : true}>
          <SelectValue>
            {selectedItem
              ? selectedItem.name
              : data?.items.find((x) => x.id == value)?.name ??
                (isLoading ? "Loading..." : "Сонгоно уу...")}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className={cn("h-full max-h-80", className)}>
          <PointSelectorContent
            selectedItem={selectedItem!}
            onSelectedItemChange={(item: PointSelectorResponse) => {
              setSelectedItem(item)
              setIsOpen(false)
              if (onChange) {
                onChange(item.id)
              }
            }}
            filterData={filterValue}
            filterChange={(value) => setFilterValue(value)}
            isLoading={isLoading}
            error={error}
            data={data}
          />
        </SelectContent>
      </Select>
    )
  }
)
PointSelector.displayName = "PointSelector"
