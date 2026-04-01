import { DivisionSelectorContentLoading } from "./division-selector-content-loading"
import { DivisionSelectorFilter } from "./division-selector-filter"
import { DivisionSelectorResponse } from "./division-selector-response"
import { SearchQuery } from "@/components/search-query"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ListX } from "lucide-react"
import React, { useState } from "react"

interface DivisionMultiSelectorContentProps {
  onSelectedItemChange: (selectedItems: DivisionSelectorResponse[]) => void
  selectedItems: string[]
  filterData: DivisionSelectorFilter
  filterChange: (params: DivisionSelectorFilter) => void
  isLoading: boolean
  error: any
  data?: DivisionSelectorResponse[]
}

const DivisionMultiSelectorContent = ({
  onSelectedItemChange,
  selectedItems,
  filterData,
  filterChange,
  isLoading,
  error,
  data,
}: DivisionMultiSelectorContentProps) => {
  const handleRowClick = (item: DivisionSelectorResponse) => {
    const isSelected = selectedItems.includes(item.id)
    let updatedSelection: string[]

    if (isSelected) {
      updatedSelection = selectedItems.filter((id) => id !== item.id)
    } else {
      updatedSelection = [...selectedItems, item.id]
    }

    onSelectedItemChange(data?.filter((x) => updatedSelection.includes(x.id)) ?? [])
  }

  return (
    <div className="flex flex-col space-y-1">
      <div className="flex gap-2">
        <SearchQuery
          defaultValue={filterData.searchTerm}
          onDebounced={(value) => {
            filterChange({ searchTerm: value })
          }}
          placeholder="Search..."
          className="w-full xl:w-full"
        />
        <ListX
          className="h-8 cursor-pointer text-muted-foreground hover:text-foreground"
          onClick={() => onSelectedItemChange([])}
        />
      </div>

      <Table className="divide-y divide-gray-200">
        <TableHeader className="bg-gray-50 dark:bg-gray-700">
          <TableRow>
            <TableHead className=" min-w-[150px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Код
            </TableHead>
            <TableHead className="w-[200px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Нэр
            </TableHead>
            <TableHead className="w-[200px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Компанийн нэр
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && <DivisionSelectorContentLoading />}
          {error && <div>{error.message}</div>}
          {!isLoading &&
            data?.map((data) => {
              const isSelected = selectedItems.includes(data.id)
              return (
                <TableRow
                  key={data.id}
                  // className={`cursor-pointer hover:bg-gray-200 ${
                  //   selectedItems?.id == data.id ? "bg-gray-200" : ""
                  // }`}
                  onClick={() => handleRowClick(data)}
                  className={`cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-800 ${
                    isSelected ? "bg-gray-300 dark:bg-gray-600" : ""
                  }`}
                >
                  <TableCell className="max-w-[100px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-500 dark:text-gray-300">
                    {data.code}
                  </TableCell>
                  <TableCell className="max-w-[20px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-900 dark:text-gray-400">
                    {data.name}
                  </TableCell>
                  <TableCell className="max-w-[20px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-900 dark:text-gray-400">
                    {data.companyName}
                  </TableCell>
                </TableRow>
              )
            })}
        </TableBody>
      </Table>
    </div>
  )
}
export default DivisionMultiSelectorContent
