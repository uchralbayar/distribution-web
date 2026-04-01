import { RetrievedItemResponse } from "./retrieved-item-schema"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import React from "react"

export const RetrievedItemColumns = (): ColumnDef<RetrievedItemResponse>[] => {
  const columns: ColumnDef<RetrievedItemResponse>[] = [
    {
      accessorKey: "Дугаар",
      accessorFn: (product) => product.materialId,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Дугаар" />,
      cell: ({ row }) => <div className="px-4 text-center">{row.original.materialId}</div>,
      footer: ({ table }) => <div>{table.getFilteredRowModel().rows.length}</div>,
      enableSorting: false,
    },
    {
      accessorKey: "Барааны код",
      accessorFn: (product) => product.materialCode,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Барааны код" />,
      cell: ({ row }) => <div className="px-4 text-center">{row.original.materialCode}</div>,
      enableSorting: false,
    },
    {
      accessorKey: "Хэмжих нэгж",
      accessorFn: (product) => product.materialMeasure,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Хэмжих нэгж" />,
      cell: ({ row }) => <div className="px-4 text-center">{row.original.materialMeasure}</div>,
      enableSorting: false,
    },
    {
      accessorKey: "Илгээж буй дэлгүүр",
      accessorFn: (product) => product.fromStorageSapCode,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Илгээж буй дэлгүүр" />,
      cell: ({ row }) => <div className="px-4 text-center">{row.original.fromStorageSapCode}</div>,
      enableSorting: false,
    },
    {
      accessorKey: "Илгээж буй дэлгүүрийн байршил",
      accessorFn: (product) => product.fromStorageLocation,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Илгээж буй дэлгүүрийн байршил" />
      ),
      cell: ({ row }) => <div className="px-4 text-center">{row.original.fromStorageLocation}</div>,
      enableSorting: false,
    },
    {
      accessorKey: "Хүлээн авах дэлгүүр",
      accessorFn: (product) => product.toStorageSapCode,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Хүлээн авах дэлгүүр" />,
      cell: ({ row }) => <div className="px-4 text-center">{row.original.toStorageSapCode}</div>,
      enableSorting: false,
    },
    {
      accessorKey: "Хүлээн авах дэлгүүрийн байршил",
      accessorFn: (product) => product.toStorageLocation,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Хүлээн авах дэлгүүрийн байршил" />
      ),
      cell: ({ row }) => <div className="px-4 text-center">{row.original.toStorageLocation}</div>,
      enableSorting: false,
    },
  ]

  return columns
}
