import { CustomerSelectorContentLoading } from "./customer-selector-content-loading"
import { CustomerSelectorFilter } from "./customer-selector-filter"
import { CustomerSelectorResponse } from "./customer-selector-response"
import { Pagination } from "@/components/pagination"
import { SearchQuery } from "@/components/search-query"
import { SearchViewOptions } from "@/components/search-view-options"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PagedData } from "@/types/paged-data"
import React, { useState } from "react"

interface CustomerSelectorContentProps {
  onSelectedItemChange: (customer: CustomerSelectorResponse) => void
  selectedItem?: CustomerSelectorResponse
  filterData: CustomerSelectorFilter
  filterChange: (params: CustomerSelectorFilter) => void
  isLoading: boolean
  error: any
  data?: PagedData<CustomerSelectorResponse>
}

const CustomerSelectorContent = ({
  onSelectedItemChange,
  selectedItem,
  filterData,
  filterChange,
  isLoading,
  error,
  data,
}: CustomerSelectorContentProps) => {
  const searchColumns: any[] = [
    { key: "Code", title: "Код" },
    { key: "Name", title: "Нэр" },
    { key: "ParentName", title: "Овог" },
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
        <TableHeader className="bg-gray-50 dark:bg-gray-700">
          <TableRow>
            <TableHead className=" min-w-[150px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Код
            </TableHead>
            <TableHead className="w-[200px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Нэр
            </TableHead>
            <TableHead className="w-[200px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Овог
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && <CustomerSelectorContentLoading />}
          {error && <div>{error.message}</div>}
          {!isLoading &&
            data?.items.map((data) => (
              <TableRow
                key={data.id}
                className={`cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-800 ${
                  selectedItem?.id == data.id ? "bg-gray-200 dark:bg-gray-600" : ""
                }`}
                onClick={() => onSelectedItemChange(data)}
              >
                <TableCell className="max-w-[20px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-900 dark:text-gray-300">
                  {data.code}
                </TableCell>
                <TableCell className="max-w-[50px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-500 dark:text-gray-400">
                  {data.name}
                </TableCell>
                <TableCell className="max-w-[100px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-500 dark:text-gray-400">
                  {data.parentName}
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
export default CustomerSelectorContent
