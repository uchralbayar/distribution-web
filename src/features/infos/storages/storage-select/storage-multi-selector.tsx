import StorageMultiSelectorContent from "./storage-multi-selector-content"
import { StorageSelectorFilter } from "./storage-selector-filter"
import { StorageSelectorResponse } from "./storage-selector-response"
import { useGetStoragesForSelector } from "./useGetStoragesForSelector"
import { Select, SelectContent, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"
import { X } from "lucide-react"
import React, { useEffect, useRef, useState } from "react"

interface StorageMultiSelectorProps {
  name?: string | undefined
  value?: string[] | undefined
  onChange?: (value: string[]) => void
  disabled?: boolean | undefined
  defaultValue?: string[] | undefined
  className?: string | undefined
  divisionId?: string
  autoFocus?: boolean
}

const StorageMultiSelector = React.forwardRef<HTMLElement, StorageMultiSelectorProps>(
  ({ name, value = [], onChange, disabled, defaultValue = [], className, divisionId, autoFocus }, ref) => {
    const [selectedItems, setSelectedItems] = useState<string[]>([])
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

    // useEffect(() => {
    //   setSelectedItems(value || [])
    // }, [value])

    const handleSelection = (selected: StorageSelectorResponse[]) => {
      const selectedIds = selected.map((item) => item.id)
      setSelectedItems(selectedIds)
      if (onChange) {
        onChange(selectedIds)
      }
    }

    return (
      <div>
        <Select open={isOpen} onOpenChange={setIsOpen} disabled={disabled} name={name}>
          <SelectTrigger
            className="text-left"
            ref={(node) => {
              triggerRef.current = node
              if (typeof ref === "function") ref(node)
              else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = node
            }}
          >
            <SelectValue>
              {selectedItems.length > 0
                ? selectedItems.map((id) => data?.find((x) => x.id === id)?.name).join(", ")
                : isLoading
                ? "Loading..."
                : "Сонгоно уу..."}
            </SelectValue>
          </SelectTrigger>
          <SelectContent className={cn("h-full", className)}>
            <StorageMultiSelectorContent
              selectedItems={selectedItems}
              onSelectedItemChange={handleSelection}
              filterData={filterData}
              filterChange={setFilterData}
              isLoading={isLoading}
              error={error}
              data={data?.filter(
                (x) =>
                  !filterData.searchTerm ||
                  x.code.includes(filterData.searchTerm) ||
                  x.name.includes(filterData.searchTerm)
              )}
            />
          </SelectContent>
        </Select>
      </div>
    )
  }
)
StorageMultiSelector.displayName = "StorageMultiSelector"

export default StorageMultiSelector
