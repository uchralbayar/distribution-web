import { useGetDistributorsForSelector } from "../../hooks/useGetDistributorsForSelector"
import { DistributorSelectorResponse } from "../../types/distributor-selector-response"
import DistributorSelectorContent from "./distributor-selector-content"
import { DistributorSelectorFilter } from "./distributor-selector-filter"
import { Select, SelectContent, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"
import React, { useEffect, useRef, useState } from "react"

interface DistributorSelectorProps {
  name?: string | undefined
  value?: string | undefined
  onChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
  autoFocus?: boolean
}

const DistributorSelector = React.forwardRef<HTMLElement, DistributorSelectorProps>(
  ({ name, value, onChange, disabled, defaultValue, className, autoFocus }, ref) => {
    const [selectedItem, setSelectedItem] = useState<DistributorSelectorResponse | null>(null)
    const [isOpen, setIsOpen] = useState(false)

    const [filterData, setFilterData] = useState<DistributorSelectorFilter>({
      searchTerm: "",
    })

    const { isLoading, error, data } = useGetDistributorsForSelector()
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
              ? selectedItem.code
              : data?.find((x) => x.id == value)?.code ?? (isLoading ? "Loading..." : "Сонгоно уу...")}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className={cn("h-full", className)}>
          <DistributorSelectorContent
            selectedItem={selectedItem!}
            onSelectedItemChange={(item: DistributorSelectorResponse) => {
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
                x.firstName.includes(filterData.searchTerm) ||
                x.lastName.includes(filterData.searchTerm)
            )}
          />
        </SelectContent>
      </Select>
    )
  }
)
DistributorSelector.displayName = "DistributorSelector"

export default DistributorSelector
