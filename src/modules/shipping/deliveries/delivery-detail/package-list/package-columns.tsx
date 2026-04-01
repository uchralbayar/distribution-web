import { PackageResponse } from "./package-schema"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

const PackageColumns = (): ColumnDef<PackageResponse>[] => [
  {
    accessorKey: "Пакежийн дугаар",
    accessorFn: (p) => p.number,
    header: () => "Пакежийн дугаар",
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/packages/${row.original.id}`} className="hover:text-info">
          {row.original.number}
        </Link>
      </div>
    ),
    footer: ({ table }) => <div>{table.getFilteredRowModel().rows.length}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Огноо",
    accessorFn: (p) => p.date,
    header: ({ column }) => <DataTableColumnHeader title="Огноо" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original.date}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Товч мэдээлэл",
    accessorFn: (product) => product.description,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Товч мэдээлэл" />,
    cell: ({ row }) => <div>{row.original.description}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Ачилтын дугаар",
    accessorFn: (p) => p.shipmentNumber,
    header: () => "Ачилтын дугаар",
    cell: ({ row }) => (
      <Link href={`/shipments/${row.original.shipmentId}`} className="hover:font-semibold hover:text-info">
        {row.original.shipmentNumber}
      </Link>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Барааны тоо",
    accessorFn: (product) => product.skuCount,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Барааны тоо" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.skuCount.toLocaleString()}</div>,
    footer: ({ table }) => (
      <div className="px-4 text-right">
        {table
          .getFilteredRowModel()
          .rows.reduce((total, row) => total + row.original.skuCount, 0)
          .toLocaleString()}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Нийт тоо хэмжээ",
    accessorFn: (product) => product.totalQuantity,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт тоо хэмжээ" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.totalQuantity.toLocaleString()}</div>,
    footer: ({ table }) => (
      <div className="px-4 text-right">
        {table
          .getFilteredRowModel()
          .rows.reduce((total, row) => total + row.original.totalQuantity, 0)
          .toLocaleString()}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Нийт буцаасан тоо хэмжээ",
    accessorFn: (product) => product.totalReturnQuantity,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт буцаасан тоо хэмжээ" className="justify-end" />
    ),
    cell: ({ row }) => (
      <div className="px-4 text-right">{row.original.totalReturnQuantity.toLocaleString()}</div>
    ),
    footer: ({ table }) => (
      <div className="px-4 text-right">
        {table
          .getFilteredRowModel()
          .rows.reduce((total, row) => total + row.original.totalReturnQuantity, 0)
          .toLocaleString()}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Төлөв",
    accessorFn: (p) => p.status.id,
    header: ({ column }) => <DataTableColumnHeader title="Төлөв" column={column} />,
    cell: ({ row }) => <div>{row.original.status.description}</div>,
  },
]

export default PackageColumns
