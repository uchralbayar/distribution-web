import { InvoiceResponse } from "./invoice-schema"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

export const InvoiceColumns: ColumnDef<InvoiceResponse>[] = [
  {
    accessorKey: "Нэхэмжлэхийн дугаар",
    accessorFn: (p) => p.number,
    header: () => "Нэхэмжлэхийн дугаар",
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/invoices/${row.original.id}`} className="hover:text-info">
          {row.original.number}
        </Link>
      </div>
    ),
    footer: ({ table }) => <div>{table.getFilteredRowModel().rows.length}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Харилцагчийн код",
    accessorFn: (p) => p.customerCode,
    header: ({ column }) => <DataTableColumnHeader title="Харилцагчийн код" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original.customerCode}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Харилцагчийн нэр",
    accessorFn: (p) => p.customerName,
    header: ({ column }) => <DataTableColumnHeader title="Харилцагчийн нэр" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original.customerName}</div>,
  },
  {
    accessorKey: "Нийт эзлэхүүн (м3)",
    accessorFn: (order) => order.totalVolume,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт эзлэхүүн (м3)" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.totalVolume.toLocaleString()}</div>,
    footer: ({ table }) => (
      <div className="px-4 text-right">
        {table
          .getFilteredRowModel()
          .rows.reduce((total, row) => total + row.original.totalVolume, 0)
          .toLocaleString()}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Нийт явсан км",
    accessorFn: (order) => order.totalDistance,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт явсан км" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.totalDistance.toLocaleString()}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нийт дүн",
    accessorFn: (order) => order.totalAmount,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт дүн" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.totalAmount.toLocaleString()}</div>,
    footer: ({ table }) => (
      <div className="px-4 text-right">
        {table
          .getFilteredRowModel()
          .rows.reduce((total, row) => total + row.original.totalAmount, 0)
          .toLocaleString()}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Буцаасан шалтгаан",
    accessorFn: (p) => p.returnReason,
    header: () => "Буцаасан шалтгаан",
    cell: ({ row }) => <div className="max-w-[200px]">{row.original.returnReason ?? "-"}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Төлөв",
    accessorFn: (p) => p.status.id,
    header: ({ column }) => <DataTableColumnHeader title="Төлөв" column={column} />,
    cell: ({ row }) => <div>{row.original.status.description}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн хэрэглэгч",
    accessorFn: (ShippingCalculation) => ShippingCalculation.createdBy,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.createdBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн огноо",
    accessorFn: (ShippingCalculation) => ShippingCalculation.createdOn,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.createdOn}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан хэрэглэгч",
    accessorFn: (ShippingCalculation) => ShippingCalculation.modifiedBy,
    header: ({ column }) => <DataTableColumnHeader title="Зассан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан огноо",
    accessorFn: (ShippingCalculation) => ShippingCalculation.modifiedOn,
    header: ({ column }) => <DataTableColumnHeader title="Зассан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedOn}</div>,
    enableSorting: false,
  },
]
