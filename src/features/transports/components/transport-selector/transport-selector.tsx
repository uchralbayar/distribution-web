import { useGetTransportsForSelector } from "../../hooks/useGetTransportsForSelector"
import { TransportSelectorResponse } from "../../types/transport-selector-response"
import TransportSelectorContent from "./transport-selector-content"
import { TransportSelectorFilter } from "./transport-selector-filter"
import { Select, SelectContent, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"
import React, { useEffect, useRef, useState } from "react"

interface TransportSelectorProps {
  name?: string | undefined
  value?: string | undefined
  onChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
  autoFocus?: boolean
}

const TransportSelector = React.forwardRef<HTMLElement, TransportSelectorProps>(
  ({ name, value, onChange, disabled, defaultValue, className, autoFocus }, ref) => {
    const [selectedItem, setSelectedItem] = useState<TransportSelectorResponse | null>(null)
    const [isOpen, setIsOpen] = useState(false)

    const [filterData, setFilterData] = useState<TransportSelectorFilter>({
      searchTerm: "",
    })

    const { isLoading, error, data } = useGetTransportsForSelector()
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
              ? selectedItem.number
              : data?.find((x) => x.id == value)?.number ?? (isLoading ? "Loading..." : "Сонгоно уу...")}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className={cn("h-full", className)}>
          <TransportSelectorContent
            selectedItem={selectedItem!}
            onSelectedItemChange={(item: TransportSelectorResponse) => {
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
                x.number.includes(filterData.searchTerm ?? "") ||
                x.modelName.includes(filterData.searchTerm) ||
                x.driverName.includes(filterData.searchTerm)
            )}
          />
        </SelectContent>
      </Select>
    )
  }
)
TransportSelector.displayName = "TransportSelector"

export default TransportSelector
