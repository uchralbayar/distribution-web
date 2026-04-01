import { PackageResponse } from "./package-schema"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

export const PackageColumns = (): ColumnDef<PackageResponse>[] => {
  const columns: ColumnDef<PackageResponse>[] = [
    {
      accessorKey: "Пакежийн дугаар",
      accessorFn: (value) => value.number!,
      header: () => "Пакежийн дугаар",
      cell: ({ row }) => (
        <Link href={`/deliveries/${row.original.deliveryId}`} className="font-semibold hover:text-info">
          {row.original.number}
        </Link>
      ),
      footer: ({ table }) => <div>{table.getFilteredRowModel().rows.length}</div>,
    },
    {
      accessorKey: "Огноо",
      accessorFn: (value) => value.date,
      header: ({ column }) => <DataTableColumnHeader title="Огноо" column={column} />,
      cell: ({ row }) => <div className="whitespace-nowrap">{row.original.date}</div>,
    },
    {
      accessorKey: "Товч мэдээлэл",
      accessorFn: (value) => value.description,
      header: ({ column }) => <DataTableColumnHeader title="Товч мэдээлэл" column={column} />,
      cell: ({ row }) => <div>{row.original.description}</div>,
    },
    {
      accessorKey: "Хүргэлтийн дугаар",
      accessorFn: (value) => value.deliveryNumber,
      header: () => "Хүргэлтийн дугаар",
      cell: ({ row }) => (
        <div className="font-semibold">
          <Link href={`/deliveries/${row.original.deliveryId}`} className="hover:text-info">
            {row.original.deliveryNumber}
          </Link>
        </div>
      ),
    },
    {
      accessorKey: "Барааны тоо",
      accessorFn: (value) => value.skuCount,
      header: ({ column }) => (
        <DataTableColumnHeader title="Барааны тоо" column={column} className="justify-end text-right" />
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
    },
    {
      accessorKey: "Нийм жин (кг)",
      accessorFn: (value) => value.totalWeight,
      header: ({ column }) => (
        <DataTableColumnHeader title="Нийм жин (кг)" column={column} className="justify-end text-right" />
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
    },
    {
      accessorKey: "Нийт эзлэхүүн (м3)",
      accessorFn: (value) => value.totalVolume,
      header: ({ column }) => (
        <DataTableColumnHeader
          title="Нийт эзлэхүүн (м3)"
          column={column}
          className="justify-end text-right"
        />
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
    },
    {
      accessorKey: "Төлөв",
      accessorFn: (value) => value.status.description,
      header: ({ column }) => <DataTableColumnHeader title="Төлөв" column={column} />,
      cell: ({ row }) => <div>{row.original.status.description}</div>,
    },
  ]

  return columns
}
