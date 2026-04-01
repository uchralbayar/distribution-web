import { useGetEmployeesForSelector } from "../../hooks/useGetEmployeesForSelector"
import { EmployeeSelectorResponse } from "../../types/employee-selector-response"
import { EmployeeSelectorContent } from "./content"
import { EmployeeSelectorFilter } from "./employee-selector-filter"
import { Select, SelectContent, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"
import React, { useEffect, useRef, useState } from "react"

interface EmployeeSelectorProps {
  name?: string | undefined
  value?: string | undefined
  onChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
  autoFocus?: boolean
}

export const EmployeeSelector = React.forwardRef<HTMLElement, EmployeeSelectorProps>(
  ({ name, value, onChange, disabled, defaultValue, className, autoFocus }, ref) => {
    const [selectedItem, setSelectedItem] = useState<EmployeeSelectorResponse | null>(null)
    const [isOpen, setIsOpen] = useState(false)
    const [isFirstTime, setIsFirstTime] = useState(true)
    const [filterData, setFilterData] = useState<EmployeeSelectorFilter>({
      searchTerm: "",
      page: 1,
      pageSize: 10,
    })
    const { isLoading, error, data, mutateAsync } = useGetEmployeesForSelector()
    const triggerRef = useRef<HTMLButtonElement | null>(null)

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

      if (autoFocus && triggerRef.current) {
        triggerRef.current.focus()
      }
    }, [filterData])

    const getValueDescription = (employee?: EmployeeSelectorResponse) =>
      employee ? `${employee.code} - ${employee.firstName}` : undefined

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
              ? getValueDescription(selectedItem)
              : getValueDescription(data?.items.find((x) => x.id == value)) ??
                (isLoading ? "Loading..." : "Сонгоно уу...")}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className={cn("h-full", className)}>
          <EmployeeSelectorContent
            selectedItem={selectedItem!}
            onSelectedItemChange={(item: EmployeeSelectorResponse) => {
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
EmployeeSelector.displayName = "EmployeeSelector"
