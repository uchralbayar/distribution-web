import { LocationSelectorFilter } from "../../types/location-selector-filter"
import { LocationSelectorResponse } from "../../types/location-selector-response"
import { LocationSelectorSkeleton } from "./skeleton"
import { Pagination } from "@/components/pagination"
import { SearchWithOptions } from "@/components/search-with-options"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PagedData } from "@/types/paged-data"
import React from "react"

interface PointSelectorContentProps {
  onSelectedItemChange: (point: LocationSelectorResponse) => void
  selectedItem?: LocationSelectorResponse
  filterData: LocationSelectorFilter
  filterChange: (params: LocationSelectorFilter) => void
  isLoading: boolean
  error: any
  data?: PagedData<LocationSelectorResponse>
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
          { key: "Code", title: "Код" },
          { key: "Name", title: "Нэр" },
          { key: "ObjectType", title: "Төрөл" },
        ]}
        filterData={filterData}
        onFilterChange={filterChange}
      />
      <Table className="divide-y divide-gray-200">
        <TableHeader className="bg-gray-50">
          <TableRow>
            <TableHead className="w-[130px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Код
            </TableHead>
            <TableHead className=" min-w-[150px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Нэр
            </TableHead>
            <TableHead className="w-[130px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Төрөл
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && <LocationSelectorSkeleton />}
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
                <TableCell className="max-w-[50px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-500">
                  {data.code}
                </TableCell>
                <TableCell className="max-w-[20px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-500">
                  {data.name}
                </TableCell>
                <TableCell className="max-w-[50px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-500">
                  {data.objectType}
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
