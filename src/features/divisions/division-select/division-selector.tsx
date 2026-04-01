import DivisionSelectorContent from "./division-selector-content"
import { DivisionSelectorFilter } from "./division-selector-filter"
import { DivisionSelectorResponse } from "./division-selector-response"
import { useGetDivisionsForSelector } from "./useGetDivisionsForSelector"
import { Select, SelectContent, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"
import React, { useEffect, useRef, useState } from "react"

interface DivisionSelectorProps {
  name?: string | undefined
  value?: string | undefined
  onChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
  autoFocus?: boolean
}

const DivisionSelector = React.forwardRef<HTMLElement, DivisionSelectorProps>(
  ({ name, value, onChange, disabled, defaultValue, className, autoFocus }, ref) => {
    const [selectedItem, setSelectedItem] = useState<DivisionSelectorResponse | null>(null)
    const [isOpen, setIsOpen] = useState(false)

    const [filterData, setFilterData] = useState<DivisionSelectorFilter>({
      searchTerm: "",
    })

    const { isLoading, error, data } = useGetDivisionsForSelector()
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
          className={cn("text-left", className)}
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
          <DivisionSelectorContent
            selectedItem={value ? value : selectedItem?.id}
            onSelectedItemChange={(item: DivisionSelectorResponse) => {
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
DivisionSelector.displayName = "DivisionSelector"

export default DivisionSelector
