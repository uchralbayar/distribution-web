import { PointSelectorFilter } from "../../types/point-selector-filter"
import { PointSelectorResponse } from "../../types/point-selector-response"
import { PointSelectorSkeleton } from "./skeleton"
import { Pagination } from "@/components/pagination"
import { SearchWithOptions } from "@/components/search-with-options"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PagedData } from "@/types/paged-data"
import React from "react"

interface PointSelectorContentProps {
  onSelectedItemChange: (point: PointSelectorResponse) => void
  selectedItem?: PointSelectorResponse
  filterData: PointSelectorFilter
  filterChange: (params: PointSelectorFilter) => void
  isLoading: boolean
  error: any
  data?: PagedData<PointSelectorResponse>
}

export const PointSelectorContent = ({
  onSelectedItemChange,
  selectedItem,
  filterData,
  filterChange,
  isLoading,
  error,
  data,
}: PointSelectorContentProps) => {
  return (
    <div className="flex flex-col space-y-1">
      <SearchWithOptions
        options={[
          { key: "Name", title: "Нэр" },
          { key: "CustomerCode", title: "Харилцагчийн код" },
          { key: "CustomerName", title: "Харилцагчийн нэр" },
          { key: "CustomerParentName", title: "Харилцагчийн овог" },
        ]}
        filterData={filterData}
        onFilterChange={filterChange}
      />
      <Table className="divide-y divide-gray-200">
        <TableHeader className="bg-gray-50">
          <TableRow>
            <TableHead className=" min-w-[150px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Нэр
            </TableHead>
            <TableHead className="w-[130px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Харилцагчийн код
            </TableHead>
            <TableHead className="w-[130px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Харилцагчийн нэр
            </TableHead>
            <TableHead className="w-[170px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Харилцагчийн бүлгийн нэр
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && <PointSelectorSkeleton />}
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
                <TableCell className="max-w-[20px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-500">
                  {data.name}
                </TableCell>
                <TableCell className="max-w-[50px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-500">
                  {data.customerCode}
                </TableCell>
                <TableCell className="max-w-[50px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-500">
                  {data.customerName}
                </TableCell>
                <TableCell className="max-w-[100px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-500">
                  {data.customerParentName}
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
