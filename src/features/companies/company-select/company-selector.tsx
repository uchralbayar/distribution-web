import CompanySelectorContent from "./company-selector-content"
import { CompanySelectorFilter } from "./company-selector-filter"
import { CompanySelectorResponse } from "./company-selector-response"
import { useGetCompaniesForSelector } from "./useGetCompaniesForSelector"
import { Select, SelectContent, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"
import React, { useEffect, useState } from "react"

interface CompanySelectorProps {
  name?: string | undefined
  value?: string | undefined
  onChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
}

const CompanySelector = React.forwardRef<HTMLElement, CompanySelectorProps>(
  ({ name, value, onChange, disabled, defaultValue, className }, ref) => {
    const [selectedItem, setSelectedItem] = useState<CompanySelectorResponse | null>(null)
    const [isOpen, setIsOpen] = useState(false)

    const [filterData, setFilterData] = useState<CompanySelectorFilter>({
      searchTerm: "",
    })

    const { isLoading, error, data, mutateAsync } = useGetCompaniesForSelector()

    useEffect(() => {
      mutateAsync({
        ...filterData,
      }).then((data) => {
        const selectedItem = data.find((x) => x.id == value)
        if (selectedItem) {
          setSelectedItem(selectedItem)
        }
      })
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
        <SelectTrigger className="text-left">
          <SelectValue>
            {selectedItem
              ? selectedItem.name
              : data?.find((x) => x.id == value)?.name ?? (isLoading ? "Loading..." : "Сонгоно уу...")}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className={cn("h-full max-h-80", className)}>
          <CompanySelectorContent
            selectedItem={selectedItem!}
            onSelectedItemChange={(item: CompanySelectorResponse) => {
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
CompanySelector.displayName = "CompanySelector"

export default CompanySelector
