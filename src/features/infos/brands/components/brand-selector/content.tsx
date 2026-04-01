import { BrandSelectorFilter } from "../../types/brand-filter-request"
import { BrandSelectorResponse } from "../../types/brand-selector-response"
import { BrandSelectorSkeleton } from "./skeleton"
import { Pagination } from "@/components/pagination"
import { SearchQuery } from "@/components/search-query"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PagedData } from "@/types/paged-data"
import React from "react"

interface BrandSelectorContentProps {
  onSelectedItemChange: (Brand: BrandSelectorResponse) => void
  selectedItem?: BrandSelectorResponse
  filterData: BrandSelectorFilter
  filterChange: (params: BrandSelectorFilter) => void
  isLoading: boolean
  error: any
  data?: PagedData<BrandSelectorResponse>
}

export const BrandSelectorContent = ({
  onSelectedItemChange,
  selectedItem,
  filterData,
  filterChange,
  isLoading,
  error,
  data,
}: BrandSelectorContentProps) => {
  return (
    <div className="flex h-[calc(30vh-10px)] flex-col space-y-1">
      <SearchQuery
        defaultValue={filterData.searchTerm}
        onDebounced={(value) => {
          filterChange({ searchTerm: value, page: 1, pageSize: filterData.pageSize })
        }}
        placeholder="Search..."
        className="w-full xl:w-full"
      />
      <Table className="divide-y divide-gray-200">
        <TableHeader className="bg-gray-50">
          <TableRow>
            <TableHead className=" min-w-[150px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Код
            </TableHead>
            <TableHead className="w-[130px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Нэр
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && <BrandSelectorSkeleton />}
          {error && <div>{error.message}</div>}
          {!isLoading &&
            data?.items.map((data) => (
              <TableRow
                key={data.id}
                className={`cursor-pointer hover:bg-gray-200 ${
                  selectedItem?.id == data.id ? "bg-gray-200" : ""
                }`}
                onClick={() => onSelectedItemChange(data)}
              >
                <TableCell className="max-w-[20px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-900">
                  {data.code}
                </TableCell>
                <TableCell className="max-w-[50px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-500">
                  {data.name}
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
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
