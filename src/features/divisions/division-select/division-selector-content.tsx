import { DivisionSelectorContentLoading } from "./division-selector-content-loading"
import { DivisionSelectorFilter } from "./division-selector-filter"
import { DivisionSelectorResponse } from "./division-selector-response"
import { SearchQuery } from "@/components/search-query"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import React from "react"

interface DivisionSelectorContentProps {
  onSelectedItemChange: (Division: DivisionSelectorResponse) => void
  selectedItem?: string
  filterData: DivisionSelectorFilter
  filterChange: (params: DivisionSelectorFilter) => void
  isLoading: boolean
  error: any
  data?: DivisionSelectorResponse[]
}

const DivisionSelectorContent = ({
  onSelectedItemChange,
  selectedItem,
  filterData,
  filterChange,
  isLoading,
  error,
  data,
}: DivisionSelectorContentProps) => {
  const sortedData = data
    ? [...data].sort((a, b) => (a.id === selectedItem ? -1 : b.id === selectedItem ? 1 : 0))
    : []
  return (
    <div className="flex flex-col space-y-1">
      <SearchQuery
        defaultValue={filterData.searchTerm}
        onDebounced={(value) => {
          filterChange({ searchTerm: value })
        }}
        placeholder="Search..."
        className="w-full xl:w-full"
      />
      <Table className="divide-y divide-gray-200">
        <TableHeader className="bg-gray-50 dark:bg-gray-700">
          <TableRow>
            <TableHead className=" min-w-[150px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Код
            </TableHead>
            <TableHead className="w-[130px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Нэр
            </TableHead>
            <TableHead className="w-[170px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Компанийн нэр
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && <DivisionSelectorContentLoading />}
          {error && <div>{error.message}</div>}
          {!isLoading &&
            sortedData?.map((data) => (
              <TableRow
                key={data.id}
                className={`cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-800 ${
                  selectedItem == data.id ? "bg-gray-200 dark:bg-gray-600" : ""
                }`}
                onClick={() => onSelectedItemChange(data)}
              >
                <TableCell className="max-w-[20px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-500 dark:text-gray-300">
                  {data.code}
                </TableCell>
                <TableCell className="max-w-[50px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-900 dark:text-gray-400">
                  {data.name}
                </TableCell>
                <TableCell className="max-w-[100px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-900 dark:text-gray-400">
                  {data.companyName}
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </div>
  )
}
export default DivisionSelectorContent
