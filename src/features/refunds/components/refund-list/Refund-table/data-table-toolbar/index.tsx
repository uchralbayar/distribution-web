"use client"

import {
  DataTableSelectedActionMenu,
  SelectedActionMenuItem,
} from "@/components/data-table/data-table-selected-action-menu"
import { DataTableViewOptions } from "@/components/data-table/data-table-view-options"
import { Input } from "@/components/ui/input"
import { Table } from "@tanstack/react-table"

interface DataTableToolbarProps<TData> {
  table: Table<TData>
  searchPlaceholder: string
  searchColumnId: string
  children?: React.ReactNode
  facetedFilters?: React.ReactElement[]
  selectedActionMenus?: SelectedActionMenuItem[]
  isLoadingSelectedAction?: boolean
}

export function DataTableToolbar<TData>({
  table,
  searchPlaceholder,
  searchColumnId,
  children,
  facetedFilters,
  selectedActionMenus,
  isLoadingSelectedAction,
}: DataTableToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center space-x-2">
        {selectedActionMenus &&
          selectedActionMenus.length > 0 &&
          (table.getIsSomeRowsSelected() || table.getIsAllRowsSelected()) && (
            <DataTableSelectedActionMenu
              items={selectedActionMenus}
              table={table}
              isLoading={isLoadingSelectedAction ?? false}
            />
          )}
        <Input
          placeholder={searchPlaceholder}
          value={(table.getColumn(searchColumnId)?.getFilterValue() as string) ?? ""}
          onChange={(event) => table.getColumn(searchColumnId)?.setFilterValue(event.target.value)}
          className="h-8 w-[250px] xl:w-[350px]"
        />
      </div>
      <DataTableViewOptions table={table} />
    </div>
  )
}
