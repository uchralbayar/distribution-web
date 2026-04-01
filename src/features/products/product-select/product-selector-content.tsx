import { ProductSelectorContentLoading } from "./product-selector-content-loading"
import { ProductSelectorFilter } from "./product-selector-filter"
import { ProductSelectorResponse } from "./product-selector-response"
import { Pagination } from "@/components/pagination"
import { SearchQuery } from "@/components/search-query"
import { SearchViewOptions } from "@/components/search-view-options"
import { SearchWithOptions } from "@/components/search-with-options"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PagedData } from "@/types/paged-data"
import React, { useState } from "react"

interface ProductSelectorContentProps {
  onSelectedItemChange: (product: ProductSelectorResponse) => void
  selectedItem?: ProductSelectorResponse
  filterData: ProductSelectorFilter
  filterChange: (params: ProductSelectorFilter) => void
  isLoading: boolean
  error: any
  data?: PagedData<ProductSelectorResponse>
}

const ProductSelectorContent = ({
  onSelectedItemChange,
  selectedItem,
  filterData,
  filterChange,
  isLoading,
  error,
  data,
}: ProductSelectorContentProps) => {
  return (
    <div className="flex flex-col space-y-1">
      <SearchWithOptions
        options={[
          { key: "Sku", title: "Код" },
          { key: "Name", title: "Нэр" },
        ]}
        filterData={filterData}
        onFilterChange={filterChange}
      />
      <Table className="divide-y divide-gray-200">
        <TableHeader className="bg-gray-50">
          <TableRow>
            <TableHead className=" min-w-[150px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Барааны код
            </TableHead>
            <TableHead className="w-[400px] px-4 py-1 text-left text-sm font-medium tracking-wider">
              Барааны нэр
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && <ProductSelectorContentLoading />}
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
                <TableCell className="max-w-[100px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-500">
                  {data.sku}
                </TableCell>
                <TableCell className="max-w-[20px] truncate whitespace-nowrap px-4 py-2 text-sm text-gray-900">
                  {data.name}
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
export default ProductSelectorContent
