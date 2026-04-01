import StorageSelectorContent from "./storage-selector-content"
import { StorageSelectorFilter } from "./storage-selector-filter"
import { StorageSelectorResponse } from "./storage-selector-response"
import { useGetStoragesForSelector } from "./useGetStoragesForSelector"
import { Select, SelectContent, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"
import React, { useEffect, useRef, useState } from "react"

interface StorageSelectorProps {
  name?: string | undefined
  value?: string | undefined
  onChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
  divisionId?: string
  autoFocus?: boolean
}

const StorageSelector = React.forwardRef<HTMLElement, StorageSelectorProps>(
  ({ name, value, onChange, disabled, defaultValue, className, divisionId, autoFocus }, ref) => {
    const [selectedItem, setSelectedItem] = useState<StorageSelectorResponse | null>(null)
    const [isOpen, setIsOpen] = useState(false)

    const [filterData, setFilterData] = useState<StorageSelectorFilter>({
      searchTerm: "",
    })

    const { isLoading, error, data } = useGetStoragesForSelector(divisionId ?? "")
    const triggerRef = useRef<HTMLButtonElement | null>(null)

    useEffect(() => {
      if (autoFocus && triggerRef.current) {
        triggerRef.current.focus()
      }
    }, [autoFocus])

    return (
      <Select
        value={value}
        name={name}
        disabled={disabled}
        defaultValue={defaultValue}
        open={isOpen}
        onOpenChange={setIsOpen}
      >
        <SelectTrigger
          className="text-left"
          ref={(node) => {
            triggerRef.current = node
            if (typeof ref === "function") ref(node)
            else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = node
          }}
        >
          <SelectValue>
            {selectedItem
              ? selectedItem.name
              : data?.find((x) => x.id == value)?.name ?? (isLoading ? "Loading..." : "Сонгоно уу...")}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className={cn("h-full max-h-80", className)}>
          <StorageSelectorContent
            selectedItem={selectedItem!}
            onSelectedItemChange={(item: StorageSelectorResponse) => {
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
            data={data?.filter(
              (x) =>
                !filterData.searchTerm ||
                x.code.includes(filterData.searchTerm ?? "") ||
                x.name.includes(filterData.searchTerm)
            )}
          />
        </SelectContent>
      </Select>
    )
  }
)
StorageSelector.displayName = "StorageSelector"

export default StorageSelector
