"use client"

import { Columns } from "./columns"
import { DataTableToolbar } from "./data-table-toolbar"
import { DataTable } from "@/components/data-table"
import { DataTablePagination } from "@/components/data-table/data-table-pagination"
import { IRefundSummaryResponse } from "@/features/refunds/types/Responses/RefundSummaryResponse"
import toLocationSorting from "@/modules/orders/orders/components/order-list/to-location-sorting"
import {
  ColumnFiltersState,
  PaginationState,
  SortingState,
  VisibilityState,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import React from "react"

interface IProps {
  isLoading: boolean
  error: any
  refunds?: IRefundSummaryResponse[]
  pageIndex: number
  pageSize: number
  onRefundChanged: () => void
}

const RefundDataTable: React.FC<IProps> = ({
  isLoading,
  error,
  refunds,
  pageIndex,
  pageSize,
  onRefundChanged: onRefundChanged,
}) => {
  const [rowSelection, setRowSelection] = React.useState({})
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({
    createdBy: false,
    createdAt: false,
    toCustomerDeliveryMessageStatus: false,
  })
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [pagination, setPagination] = React.useState<PaginationState>({ pageIndex, pageSize })

  const columns = Columns({ onRefundChanged })

  const table = useReactTable({
    data: refunds ?? [],
    columns: columns,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
      pagination,
    },
    sortingFns: {
      toLocationSorting,
    },
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    onPaginationChange: setPagination,
  })

  return (
    <div className="space-y-4">
      <DataTableToolbar
        table={table}
        searchPlaceholder="Харилцагчийн нэрээр хайх..."
        searchColumnId="Харилцагчийн нэр"
      />
      <div className="rounded-md border">
        <DataTable
          table={table}
          columnCount={columns.length}
          isLoading={isLoading}
          errorText={error?.message}
        />
      </div>
      <DataTablePagination storeKey="refund" table={table} />
    </div>
  )
}

export default RefundDataTable
