import { TransportSelectorResponse } from "../../types/transport-selector-response"
import { TransportSelectorContentLoading } from "./transport-selector-content-loading"
import { TransportSelectorFilter } from "./transport-selector-filter"
import { SearchQuery } from "@/components/search-query"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import React from "react"

interface TransportSelectorContentProps {
  onSelectedItemChange: (System: TransportSelectorResponse) => void
  selectedItem?: TransportSelectorResponse
  filterData: TransportSelectorFilter
  filterChange: (params: TransportSelectorFilter) => void
  isLoading: boolean
  error: any
  data?: TransportSelectorResponse[]
}

const TransportSelectorContent = ({
  onSelectedItemChange,
  selectedItem,
  filterData,
  filterChange,
  isLoading,
  error,
  data,
}: TransportSelectorContentProps) => {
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
              Улсын дугаар
            </TableHead>
            <TableHead className="w-[150px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Марк
            </TableHead>
            <TableHead className="w-[250px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Жолоочийн нэр
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && <TransportSelectorContentLoading />}
          {error && <div>{error.message}</div>}
          {!isLoading &&
            data?.map((data) => (
              <TableRow
                key={data.id}
                className={`cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-800 ${
                  selectedItem?.id == data.id ? "bg-gray-200 dark:bg-gray-600" : ""
                }`}
                onClick={() => onSelectedItemChange(data)}
              >
                <TableCell className="max-w-[100px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-500 dark:text-gray-300">
                  {data.number}
                </TableCell>
                <TableCell className="max-w-[20px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-900 dark:text-gray-400">
                  {data.modelName}
                </TableCell>
                <TableCell className="max-w-[20px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-900 dark:text-gray-400">
                  {data.driverName}
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </div>
  )
}
export default TransportSelectorContent
