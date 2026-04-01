import BarcodeSelectorContent from "./barcode-selector-content"
import { BarcodeSelectorFilter } from "./barcode-selector-filter"
import { BarcodeSelectorResponse } from "./barcode-selector-response"
import { useGetBarcodesForSelector } from "./useGetBarcodesForSelector"
import { FormDescription } from "@/components/ui/form"
import { Select, SelectContent, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"
import React, { useEffect, useState } from "react"

interface BarcodeSelectorProps {
  name?: string | undefined
  value?: string | undefined
  onChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
}

const BarcodeSelector = React.forwardRef<HTMLElement, BarcodeSelectorProps>(
  ({ name, value, onChange, disabled, defaultValue, className }, ref) => {
    const [selectedItem, setSelectedItem] = useState<BarcodeSelectorResponse | null>(null)
    const [isOpen, setIsOpen] = useState(false)
    const [isFirstTime, setIsFirstTime] = useState(true)

    const [filterData, setFilterData] = useState<BarcodeSelectorFilter>({
      searchTerm: "",
      searchColumns: "Barcode",
      page: 1,
      pageSize: 10,
    })

    const { isLoading, error, data, mutateAsync } = useGetBarcodesForSelector()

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

    const getProductDescription = (barcode?: BarcodeSelectorResponse) =>
      barcode ? `${barcode.productSku} - ${barcode.productName}` : ""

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
              ? selectedItem.id
              : data?.items.find((x) => x.id == value)?.id ?? (isLoading ? "Loading..." : "Сонгоно уу...")}
          </SelectValue>
        </SelectTrigger>
        <FormDescription className="text-xs italic">
          {getProductDescription(selectedItem ?? data?.items.find((x) => x.id == value))}
        </FormDescription>
        <SelectContent className={cn("h-full max-h-80", className)}>
          <BarcodeSelectorContent
            selectedItem={selectedItem!}
            onSelectedItemChange={(item: BarcodeSelectorResponse) => {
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
BarcodeSelector.displayName = "BarcodeSelector"

export default BarcodeSelector
