import { DataTableSearch } from "../data-table/data-table-search"
import {
  DataTableSelectedActionMenu,
  SelectedActionMenuItem,
} from "../data-table/data-table-selected-action-menu"
import { DataTableViewOptions } from "../data-table/data-table-view-options"
import { Button } from "../ui/button"
import { Cross2Icon } from "@radix-ui/react-icons"
import { Table } from "@tanstack/react-table"

interface DataTableToolbarProProps<TData> {
  table: Table<TData>
  searchPlaceholder?: string
  children?: React.ReactNode
  facetedFilters?: React.ReactElement[]
  selectedActionMenus?: SelectedActionMenuItem[]
  isLoadingSelectedAction?: boolean
  viewOption?: boolean
}

export function DataTableToolbarPro<TData>({
  table,
  searchPlaceholder,
  children,
  facetedFilters,
  selectedActionMenus,
  isLoadingSelectedAction,
  viewOption,
}: DataTableToolbarProProps<TData>) {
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

        {facetedFilters && facetedFilters.length > 0 && (
          <div className="flex items-center gap-2">
            {facetedFilters?.map((e, idx) => (
              <div key={idx}>{e}</div>
            ))}
          </div>
        )}

        {isFiltered && (
          <Button variant="ghost" onClick={() => table.resetColumnFilters()} className="h-8 px-2 lg:px-3">
            Reset
            <Cross2Icon className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">{children}</div>
        {viewOption ? (
          <div className="content-end pt-12">
            <DataTableViewOptions table={table} />
          </div>
        ) : (
          <DataTableViewOptions table={table} />
        )}
      </div>
    </div>
  )
}
