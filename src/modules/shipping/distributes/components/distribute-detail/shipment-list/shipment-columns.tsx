import { ShipmentResponse } from "./shipment-schema"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

export const ShipmentColumns: ColumnDef<ShipmentResponse>[] = [
  {
    accessorKey: "Ачилтын дугаар",
    accessorFn: (p) => p.number,
    header: () => "Ачилтын дугаар",
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/shipments/${row.original.id}`} className="hover:text-info">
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
    accessorKey: "Байршил",
    accessorFn: (p) => p.storageName,
    header: ({ column }) => <DataTableColumnHeader title="Байршил" column={column} />,
    cell: ({ row }) => <div>{`${row.original.storageCode} - ${row.original.storageName}`}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Пакежийн тоо",
    accessorFn: (order) => order.packageCount,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Пакежийн тоо" className="justify-end text-right" />
    ),
    cell: ({ row }) => <div className="text-right">{row.original.packageCount.toLocaleString()}</div>,
    footer: ({ table }) => (
      <div className="text-right">
        {table
          .getFilteredRowModel()
          .rows.reduce((total, row) => total + row.original.packageCount, 0)
          .toLocaleString()}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Нийт жин (кг)",
    accessorFn: (product) => product.totalWeight,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт жин (кг)" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.totalWeight.toLocaleString()}</div>,
    footer: ({ table }) => (
      <div className="px-4 text-right">
        {table
          .getFilteredRowModel()
          .rows.reduce((total, row) => total + row.original.totalWeight, 0)
          .toLocaleString()}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Нийт эзлэхүүн (м3)",
    accessorFn: (product) => product.totalVolume,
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
    accessorKey: "Төлөв",
    accessorFn: (p) => p.status.id,
    header: ({ column }) => <DataTableColumnHeader title="Төлөв" column={column} />,
    cell: ({ row }) => <div>{row.original.status.description}</div>,
  },
]
