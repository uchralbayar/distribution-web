import { EmployeeSelectorResponse } from "../../types/employee-selector-response"
import { EmployeeSelectorFilter } from "./employee-selector-filter"
import { EmployeeSelectorSkeleton } from "./skeleton"
import { Pagination } from "@/components/pagination"
import { SearchQuery } from "@/components/search-query"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PagedData } from "@/types/paged-data"
import React from "react"

interface EmployeeSelectorContentProps {
  onSelectedItemChange: (Employee: EmployeeSelectorResponse) => void
  selectedItem?: EmployeeSelectorResponse
  filterData: EmployeeSelectorFilter
  filterChange: (params: EmployeeSelectorFilter) => void
  isLoading: boolean
  error: any
  data?: PagedData<EmployeeSelectorResponse>
}

export const EmployeeSelectorContent = ({
  onSelectedItemChange,
  selectedItem,
  filterData,
  filterChange,
  isLoading,
  error,
  data,
}: EmployeeSelectorContentProps) => {
  return (
    <div className="flex flex-col space-y-1">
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
            <TableHead className="w-[130px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Овог
            </TableHead>
            <TableHead className="w-[170px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Салбар
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && <EmployeeSelectorSkeleton />}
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
                  {data.firstName}
                </TableCell>
                <TableCell className="max-w-[50px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-500">
                  {data.lastName}
                </TableCell>
                <TableCell className="max-w-[100px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-500">
                  {data.divisionName}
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
