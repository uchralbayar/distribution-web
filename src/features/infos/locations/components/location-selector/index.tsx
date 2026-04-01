import { useGetLocationsForSelector } from "../../hooks/useGetLocationsForSelector"
import { LocationSelectorFilter } from "../../types/location-selector-filter"
import { LocationSelectorResponse } from "../../types/location-selector-response"
import { PointSelectorContent } from "./content"
import { Select, SelectContent, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"
import React, { useEffect, useState } from "react"

interface LocationSelectorProps {
  name?: string | undefined
  value?: string | undefined
  onChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
}

export const LocationSelector = React.forwardRef<HTMLElement, LocationSelectorProps>(
  ({ name, value, onChange, disabled, defaultValue, className }, ref) => {
    const [selectedItem, setSelectedItem] = useState<LocationSelectorResponse | null>(null)
    const [isOpen, setIsOpen] = useState(false)
    const [isFirstTime, setIsFirstTime] = useState(true)

    const [filterValue, setFilterValue] = useState<LocationSelectorFilter>({
      searchTerm: "",
      searchBy: "Code",
      page: 1,
      pageSize: 10,
    })

    const { isLoading, error, data, mutateAsync } = useGetLocationsForSelector()

    useEffect(() => {
      mutateAsync({
        ...filterValue,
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
    }, [filterValue])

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
          <PointSelectorContent
            selectedItem={selectedItem!}
            onSelectedItemChange={(item: LocationSelectorResponse) => {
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
LocationSelector.displayName = "LocationSelector"
