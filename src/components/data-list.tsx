import { DataTable } from "./data-table"
import { DataTablePagination } from "./data-table/data-table-pagination"
import { SelectedActionMenuItem } from "./data-table/data-table-selected-action-menu"
import { DataTableToolbar } from "./data-table/data-table-toolbar"
import toLocationSorting from "@/modules/orders/orders/components/order-list/to-location-sorting"
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  Table,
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
  data?: TData[]
  columns: ColumnDef<TData>[]
  isLoading?: boolean
  errorText?: string
  searchPlaceholder?: string
  searchPlaceholderClassName?: string
  searchColumnId?: string
  facetedFilters?: (table: Table<TData>) => React.ReactElement[]
  selectedActionMenus?: SelectedActionMenuItem[]
  isLoadingSelectedAction?: boolean
  defaultColumnVisibility?: VisibilityState
  children?: React.ReactNode
  selectedItem?: (ids: string[]) => void
}

export function DataList<TData>({
  data,
  columns,
  isLoading,
  errorText,
  searchPlaceholder,
  searchPlaceholderClassName,
  searchColumnId,
  facetedFilters,
  selectedActionMenus,
  isLoadingSelectedAction,
  defaultColumnVisibility,
  children,
  selectedItem,
}: IProps<TData>) {
  const [rowSelection, setRowSelection] = React.useState({})
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>(
    defaultColumnVisibility ?? {}
  )
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [sorting, setSorting] = React.useState<SortingState>([])

  const table = useReactTable({
    data: data ?? [],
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

  const deSelectAll = () => {
    table.toggleAllRowsSelected(false)
  }

  return (
    <div className="space-y-4">
      <DataTableToolbar
        table={table}
        searchPlaceholder={searchPlaceholder}
        searchPlaceholderClassName={searchPlaceholderClassName}
        searchColumnId={searchColumnId}
        facetedFilters={facetedFilters ? facetedFilters(table) : undefined}
        selectedActionMenus={selectedActionMenus}
        isLoadingSelectedAction={isLoadingSelectedAction}
      >
        {children}
      </DataTableToolbar>
      <div className="rounded-md border">
        <DataTable table={table} columnCount={columns.length} isLoading={isLoading} errorText={errorText} />
      </div>
      {/* <DataTablePagination storeKey="" table={table} /> */}
    </div>
  )
}
