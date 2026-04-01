import { BarcodeSelectorContentLoading } from "./barcode-selector-content-loading"
import { BarcodeSelectorFilter } from "./barcode-selector-filter"
import { BarcodeSelectorResponse } from "./barcode-selector-response"
import { Pagination } from "@/components/pagination"
import { SearchQuery } from "@/components/search-query"
import { SearchViewOptions } from "@/components/search-view-options"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PagedData } from "@/types/paged-data"
import React, { useState } from "react"

interface BarcodeSelectorContentProps {
  onSelectedItemChange: (barcode: BarcodeSelectorResponse) => void
  selectedItem?: BarcodeSelectorResponse
  filterData: BarcodeSelectorFilter
  filterChange: (params: BarcodeSelectorFilter) => void
  isLoading: boolean
  error: any
  data?: PagedData<BarcodeSelectorResponse>
}

const BarcodeSelectorContent = ({
  onSelectedItemChange,
  selectedItem,
  filterData,
  filterChange,
  isLoading,
  error,
  data,
}: BarcodeSelectorContentProps) => {
  const searchColumns: any[] = [
    { key: "Barcode", title: "Баркод" },
    { key: "Sku", title: "Барааны код" },
    { key: "Name", title: "Барааны нэр" },
  ]

  return (
    <div className="flex flex-col space-y-1">
      <div className="flex items-center gap-2 text-center">
        <SearchQuery
          defaultValue={filterData.searchTerm}
          onDebounced={(value) => {
            filterChange({
              searchTerm: value,
              searchColumns: filterData.searchColumns,
              page: 1,
              pageSize: filterData.pageSize,
            })
          }}
          placeholder="Search..."
          className="w-full xl:w-full"
        />
        <SearchViewOptions
          searchColumns={searchColumns ?? []}
          checkedValue={filterData.searchColumns}
          onChangeCheckedValue={(value) => {
            filterChange({
              searchTerm: filterData.searchTerm,
              searchColumns: value,
              page: 1,
              pageSize: filterData.pageSize,
            })
          }}
        />
      </div>
      <Table className="divide-y divide-gray-200">
        <TableHeader className="bg-gray-50">
          <TableRow>
            <TableHead className="w-[200px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Баркод
            </TableHead>
            <TableHead className="w-[150px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Барааны код
            </TableHead>
            <TableHead className="w-full px-4 py-1 text-left text-sm font-medium tracking-wider">
              Барааны нэр
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && <BarcodeSelectorContentLoading />}
          {error && <div>{error.message}</div>}
          {!isLoading &&
            data?.items.map((data) => (
              <TableRow
                key={data.id}
                className={`cursor-pointer hover:bg-gray-200 ${
                  selectedItem?.id === data.id ? "bg-gray-200" : ""
                }`}
                onClick={() => onSelectedItemChange(data)}
              >
                <TableCell className="max-w-[200px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-900">
                  {data.id}
                </TableCell>
                <TableCell className="max-w-[150px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-500">
                  {data.productSku}
                </TableCell>
                <TableCell className="max-w-[350px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-500">
                  {data.productName}
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
      {data?.totalCount === 0 && (
        <div className="flex h-24 items-center justify-center text-center">Үр дүн олдсонгүй.</div>
      )}
      <Pagination
        page={data?.page ?? 1}
        pageSize={data?.pageSize ?? 10}
        pageChange={(value) => filterChange({ ...filterData, page: value })}
        pageSizeChange={(page, page_size) =>
          filterChange({ ...filterData, page: page, pageSize: page_size })
        }
        totalCount={data?.totalCount ?? 0}
        hasNextPage={data?.hasNextPage ?? false}
        hasPreviousPage={data?.hasPreviousPage ?? false}
      />
    </div>
  )
}
export default BarcodeSelectorContent
