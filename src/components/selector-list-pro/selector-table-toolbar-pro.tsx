import { DataTableSearch } from "../data-table/data-table-search"
import {
  DataTableSelectedActionMenu,
  SelectedActionMenuItem,
} from "../data-table/data-table-selected-action-menu"
import { Button } from "../ui/button"
import { Cross2Icon } from "@radix-ui/react-icons"
import { Table } from "@tanstack/react-table"

interface SelectorTableToolbarProProps<TData> {
  table: Table<TData>
  searchPlaceholder?: string
  children?: React.ReactNode
  selectedActionMenus?: SelectedActionMenuItem[]
  isLoadingSelectedAction?: boolean
}

export function SelectorTableToolbarPro<TData>({
  table,
  searchPlaceholder,
  children,
  selectedActionMenus,
  isLoadingSelectedAction,
}: SelectorTableToolbarProProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0

  return (
    <div className="flex flex-auto items-center justify-between">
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

        {searchPlaceholder && <DataTableSearch placeholder={searchPlaceholder} />}

        {isFiltered && (
          <Button variant="ghost" onClick={() => table.resetColumnFilters()} className="h-8 px-2 lg:px-3">
            Reset
            <Cross2Icon className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">{children}</div>
      </div>
    </div>
  )
}
