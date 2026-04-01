import AddRefundItemButton from "./buttons/AddRefundItemButton"
import ChangeWarehouseToSelectedItemsButton from "./buttons/ChangeWarehouseToSelectedItemsButton"
import { StatusFacetedFilter } from "./faceted-filters/status-faceted-filter"
import { RefundItemTableColumns } from "./refund-item-table-columns"
import { DataTable } from "@/components/data-table"
import { DataTableToolbar } from "@/components/data-table/data-table-toolbar"
import { IRefundItemResponse } from "@/features/refunds/types/Responses/IRefundItemResponse"
import { IRefundResponse } from "@/features/refunds/types/Responses/IRefundResponse"
import toLocationSorting from "@/modules/orders/orders/components/order-list/to-location-sorting"
import {
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import React from "react"

interface IProps {
  refund: IRefundResponse
  onDataChanged: () => void
}

const RefundItemTable: React.FC<IProps> = ({ refund, onDataChanged }) => {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({
    "Эзэлхүүн /м3/": false,
    "Жин /кг/": false,
    "Буцаалтын шалтгаан": false,
  })
  const [rowSelection, setRowSelection] = React.useState({})

  const data: IRefundItemResponse[] = refund.items || []

  const columns = RefundItemTableColumns({ refund, onDataChanged })

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,

    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
    sortingFns: {
      toLocationSorting,
    },
  })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <DataTableToolbar
          table={table}
          searchPlaceholder="Барааны нэрээр хайх..."
          searchColumnId="Барааны нэр"
          facetedFilters={[<StatusFacetedFilter table={table} key={1} />]}
        >
          {refund.status.id < 1 && (
            <ChangeWarehouseToSelectedItemsButton
              refund={refund}
              selectedIds={table.getFilteredSelectedRowModel().rows.map((x) => x.original.id)}
              onDataChanged={onDataChanged}
            />
          )}
          <AddRefundItemButton refund={refund} onItemAdded={onDataChanged} />
        </DataTableToolbar>
      </div>
      <div className="rounded-md border">
        <DataTable table={table} columnCount={columns.length} />
      </div>
    </div>
  )
}

export default RefundItemTable
