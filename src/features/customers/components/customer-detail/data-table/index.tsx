import { Columns } from "./columns"
import { DataTable } from "@/components/data-table"
import { DataTableToolbar } from "@/components/data-table/data-table-toolbar"
import { ICustomerAddressType } from "@/features/customers/types/Responses/customer-address-type"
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
  customerId?: string
  data: ICustomerAddressType[]
  onBranchUpdated: () => void
}

const CustomerBranchTable: React.FC<IProps> = ({ customerId, data, onBranchUpdated }) => {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({
    "Зассан хэрэглэгч": false,
    "Зассан огноо": false,
    "Үүсгэсэн хэрэглэгч": false,
    "Үүсгэсэн огноо": false,
  })
  const [rowSelection, setRowSelection] = React.useState({})

  const columns = Columns({ customerId, onBranchUpdated })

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
        <DataTableToolbar table={table} searchPlaceholder="Нэрээр хайх..." searchColumnId="Нэр" />
      </div>
      <div className="rounded-md border">
        <DataTable table={table} columnCount={columns.length} />
      </div>
    </div>
  )
}

export default CustomerBranchTable
