import { ITransportOrderResponse } from "../../types/Responses/IOrderResponse"
import DeleteTransportOrderItemButton from "./DeleteTransportOrderItemButton"
import TransportOrderDetailTableLoading from "./TransportOrderDetailTableLoading"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import toLocationSorting from "@/modules/orders/orders/components/order-list/to-location-sorting"
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { ArrowUpDown, ChevronDown, MoreHorizontal } from "lucide-react"
import Link from "next/link"
import React from "react"

interface IProps {
  transportOrder: ITransportOrderResponse
  onDataChanged: () => void
  isLoading: boolean
}

const TransportOrderDetailTable: React.FC<IProps> = ({ transportOrder, onDataChanged, isLoading }) => {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = React.useState({})

  const data: any[] = transportOrder?.shipments || []

  const columns: ColumnDef<any>[] = [
    {
      accessorKey: "",
      header: "№",
      cell: (data) => {
        return <>{data.row.original.number}</>
      },
    },
    {
      accessorKey: "date",
      header: ({ column }) => {
        return (
          <Button
            className="p-0 text-left"
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            <div className="w-14">Огноо</div>
            <ArrowUpDown className="ml-4 h-4 w-4" />
          </Button>
        )
      },
    },
    {
      accessorKey: "",
      header: "Цаг",
      cell: (data) => {
        return <div className="min-w-9">{data.row.original.time}</div>
      },
    },
    {
      accessorKey: "",
      header: "Тээврийн хэрэгсэл",
      cell: (data) => {
        return <div className="min-w-16">{data.row.original.transport.number}</div>
      },
    },
    {
      accessorKey: "",
      header: "Жолооч",
      cell: (data) => {
        return <div className="min-w-16">{data.row.original.transport.driver?.firstName}</div>
      },
    },
    {
      accessorKey: "",
      header: "Эзлэхүүн/м3",
      cell: (data) => {
        return <div className="min-w-16">{data.row.original.volume}</div>
      },
    },
    {
      accessorKey: "",
      header: "Жин/тн/",
      cell: (data) => {
        return <div className="min-w-16">{data.row.original.weight}</div>
      },
    },
    {
      accessorKey: "",
      header: "Ачилтын төрөл",
      cell: (data) => {
        return <div>{data.row.original.type.description}</div>
      },
    },
    {
      accessorKey: "",
      header: "Үйлдэл",
      cell: (data) => {
        return (
          <div className="flex items-center justify-end gap-2 md:gap-4">
            <DeleteTransportOrderItemButton
              orderId={transportOrder.id}
              shipment={data.row.original}
              onTransportOrderItemDeleted={onDataChanged}
            />
            {data.row.original.type.id == 1 && (
              <Link href={`shipments/${data.row.original.id}`}>
                <MoreHorizontal className="w-5 cursor-pointer hover:text-blue-600" />
              </Link>
            )}
          </div>
        )
      },
    },
  ]

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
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
    <div className="w-full">
      <div className="flex items-center py-4">
        <Input
          placeholder="Огноогоор хайх..."
          // value={(table.getColumn("date")?.getFilterValue() as string) ?? ""}
          onChange={(event) => table.setGlobalFilter(event.target.value)}
          className="max-w-sm"
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="ml-auto">
              Баганууд <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => {
                return (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className="capitalize"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) => column.toggleVisibility(!!value)}
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                )
              })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {isLoading && <TransportOrderDetailTableLoading />}
            {!isLoading && table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  Хоосон байна.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export default TransportOrderDetailTable
