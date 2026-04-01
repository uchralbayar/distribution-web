import { DataTable } from "../data-table"
import { SelectedActionMenuItem } from "../data-table/data-table-selected-action-menu"
import { SelectorTablePaginationPro } from "./selector-table-pagination-pro"
import { SelectorTableToolbarPro } from "./selector-table-toolbar-pro"
import toLocationSorting from "@/modules/orders/orders/components/order-list/to-location-sorting"
import { PagedData } from "@/types/paged-data"
import {
  ColumnDef,
  ColumnFiltersState,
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

interface IProps<TData> {
  data?: PagedData<TData>
  columns: ColumnDef<TData>[]
  isLoading?: boolean
  errorText?: string
  searchPlaceholder?: string
  selectedActionMenus?: SelectedActionMenuItem[]
  isLoadingSelectedAction?: boolean
  defaultColumnVisibility?: VisibilityState
  children?: React.ReactNode
}

export function SelectorListPro<TData>({
  data,
  columns,
  isLoading,
  errorText,
  searchPlaceholder,
  selectedActionMenus,
  isLoadingSelectedAction,
  defaultColumnVisibility,
  children,
}: IProps<TData>) {
  const [rowSelection, setRowSelection] = React.useState({})
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>(
    defaultColumnVisibility ?? {}
  )
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [sorting, setSorting] = React.useState<SortingState>([])

  const table = useReactTable({
    data: data?.items ?? [],
    columns: columns,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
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
  })
  return (
    <div className="space-y-4">
      <SelectorTableToolbarPro
        table={table}
        searchPlaceholder={searchPlaceholder}
        selectedActionMenus={selectedActionMenus}
        isLoadingSelectedAction={isLoadingSelectedAction}
      >
        {children}
      </SelectorTableToolbarPro>
      <div className="max-h-[300px] overflow-y-auto rounded-md border">
        <DataTable table={table} columnCount={columns.length} isLoading={isLoading} errorText={errorText} />
      </div>
      <SelectorTablePaginationPro
        table={table}
        totalCount={data?.totalCount ?? 0}
        hasNextPage={data?.hasNextPage ?? false}
        hasPreviousPage={data?.hasPreviousPage ?? false}
      />
    </div>
  )
}
