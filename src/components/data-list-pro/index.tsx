import { DataTable } from "../data-table"
import { SelectedActionMenuItem } from "../data-table/data-table-selected-action-menu"
import { DataTablePaginationPro } from "./data-table-pagination-pro"
import { DataTableToolbarPro } from "./data-table-toolbar-pro"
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
import React, { useEffect } from "react"

interface IProps<TData> {
  data?: PagedData<TData>
  columns: ColumnDef<TData>[]
  isLoading?: boolean
  errorText?: string
  searchPlaceholder?: string
  facetedFilters?: React.ReactElement[]
  selectedActionMenus?: SelectedActionMenuItem[]
  isLoadingSelectedAction?: boolean
  defaultColumnVisibility?: VisibilityState
  children?: React.ReactNode
  viewOption?: boolean
  selectedItem?: (ids: string[]) => void
}

export function DataListPro<TData>({
  data,
  columns,
  isLoading,
  errorText,
  searchPlaceholder,
  facetedFilters,
  selectedActionMenus,
  isLoadingSelectedAction,
  defaultColumnVisibility,
  children,
  viewOption,
  selectedItem,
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

  useEffect(() => {
    if (selectedItem) {
      const selectedIds = table
        .getFilteredSelectedRowModel()
        .rows.map((x) => (x.original as { id: string }).id)
      selectedItem(selectedIds)
    }
  }, [rowSelection])

  return (
    <div className="space-y-4">
      <DataTableToolbarPro
        table={table}
        searchPlaceholder={searchPlaceholder}
        facetedFilters={facetedFilters}
        selectedActionMenus={selectedActionMenus}
        isLoadingSelectedAction={isLoadingSelectedAction}
        viewOption={viewOption}
      >
        {children}
      </DataTableToolbarPro>
      <div className="rounded-md border">
        <DataTable table={table} columnCount={columns.length} isLoading={isLoading} errorText={errorText} />
      </div>
      <DataTablePaginationPro
        table={table}
        totalCount={data?.totalCount ?? 0}
        hasNextPage={data?.hasNextPage ?? false}
        hasPreviousPage={data?.hasPreviousPage ?? false}
      />
    </div>
  )
}
