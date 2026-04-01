import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { DataTableSelectedActionMenu, SelectedActionMenuItem } from "./data-table-selected-action-menu"
import { DataTableViewOptions } from "./data-table-view-options"
import { cn } from "@/lib/utils"
import { Cross2Icon } from "@radix-ui/react-icons"
import { Table } from "@tanstack/react-table"
import React from "react"

interface DataTableToolbarProps<TData> {
  table: Table<TData>
  searchPlaceholder?: string
  searchPlaceholderClassName?: string
  searchPlaceholderSecond?: string
  searchColumnId?: string
  searchColumnIdSecond?: string
  children?: React.ReactNode
  facetedFilters?: React.ReactElement[]
  selectedActionMenus?: SelectedActionMenuItem[]
  isLoadingSelectedAction?: boolean
}

export function DataTableToolbar<TData>({
  table,
  searchPlaceholder,
  searchPlaceholderClassName,
  searchPlaceholderSecond,
  searchColumnId,
  searchColumnIdSecond,
  children,
  facetedFilters,
  selectedActionMenus,
  isLoadingSelectedAction,
}: DataTableToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0

  return (
    <div className="flex flex-auto items-center justify-between">
      <div className="flex flex-1 flex-wrap items-start gap-2">
        {selectedActionMenus &&
          selectedActionMenus.length > 0 &&
          (table.getIsSomeRowsSelected() || table.getIsAllRowsSelected()) && (
            <DataTableSelectedActionMenu
              items={selectedActionMenus}
              table={table}
              isLoading={isLoadingSelectedAction ?? false}
            />
          )}
        {searchPlaceholder && searchColumnId && (
          <Input
            placeholder={searchPlaceholder}
            value={(table.getColumn(searchColumnId)?.getFilterValue() as string) ?? ""}
            onChange={(event) => table.getColumn(searchColumnId)?.setFilterValue(event.target.value)}
            className={cn(`h-8 w-[150px] xl:w-[250px]`, searchPlaceholderClassName)}
          />
        )}

        {searchColumnIdSecond && searchPlaceholderSecond && (
          <Input
            placeholder={searchPlaceholderSecond}
            value={(table.getColumn(searchColumnIdSecond)?.getFilterValue() as string) ?? ""}
            onChange={(event) => table.getColumn(searchColumnIdSecond)?.setFilterValue(event.target.value)}
            className="h-8 w-[150px] xl:w-[250px]"
          />
        )}

        {facetedFilters && facetedFilters.length > 0 && facetedFilters?.map((e) => e)}
        {isFiltered && (
          <Button variant="ghost" onClick={() => table.resetColumnFilters()} className="h-8 px-2 lg:px-3">
            Reset
            <Cross2Icon className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">{children}</div>
        <DataTableViewOptions table={table} />
      </div>
    </div>
  )
}
