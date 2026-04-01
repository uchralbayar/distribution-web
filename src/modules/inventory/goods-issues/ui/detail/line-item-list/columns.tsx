import { LineItemResponse } from "../../../data/contracts/LineItemResponse"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

export const LineItemColumns: ColumnDef<LineItemResponse>[] = [
  {
    accessorKey: "Баркод",
    accessorFn: (lineItem) => lineItem.barcodeId!,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Баркод" />,
    cell: ({ row }) => (
      <div>
        <Link href={`/infos/barcodes/${row.original.barcodeId}`} className="hover:text-info">
          {row.original.barcodeId}
        </Link>
      </div>
    ),
    footer: ({ table }) => <div>{table.getFilteredRowModel().rows.length}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Барааны код",
    accessorFn: (lineItem) => lineItem.productSku!,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Барааны код" />,
    cell: ({ row }) => (
      <div>
        <Link href={`/infos/products/${row.original.productId}`} className="hover:text-info">
          {row.original.productSku}
        </Link>
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Барааны нэр",
    accessorFn: (lineItem) => lineItem.productName,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Барааны нэр" />,
    cell: ({ row }) => {
      return <>{row.original.productName}</>
    },
    enableSorting: false,
  },
  {
    accessorKey: "Барааны үзүүлэлт 1",
    accessorFn: (lineItem) => lineItem.productProperty1!,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Барааны үзүүлэлт 1" />,
    cell: ({ row }) => <div>{row.original.productProperty1}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Тоо хэмжээ",
    accessorFn: (lineItem) => lineItem.quantity,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Тоо хэмжээ" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.quantity.toLocaleString()}</div>,
    footer: ({ table }) => (
      <div className="px-4 text-right">
        {table
          .getFilteredRowModel()
          .rows.reduce((total, row) => total + row.original.quantity, 0)
          .toLocaleString()}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Бэлдсэн тоо хэмжээ",
    accessorFn: (lineItem) => lineItem.preparedQuantity,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Бэлдсэн тоо хэмжээ" className="justify-end" />
    ),
    cell: ({ row }) => (
      <div className="px-4 text-right">{row.original.preparedQuantity.toLocaleString()}</div>
    ),
    footer: ({ table }) => (
      <div className="px-4 text-right">
        {table
          .getFilteredRowModel()
          .rows.reduce((total, row) => total + row.original.preparedQuantity, 0)
          .toLocaleString()}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Тайлбар",
    accessorFn: (lineItem) => lineItem.preparedCommentType?.id.toString(),
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Тайлбар" className="justify-end" />
    ),
    cell: ({ row }) => (
      <div className="px-4 text-right">{row.original.preparedCommentType?.description}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Орлуулсан баркод",
    accessorFn: (lineItem) => lineItem.replacedBarcode,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Орлуулсан баркод" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.replacedBarcode}</div>,
    enableSorting: false,
  },
]
