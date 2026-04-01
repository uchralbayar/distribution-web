import { OutcomeItemResponse } from "./outcome-item-schema"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

export const OutcomeItemColumns = (): ColumnDef<OutcomeItemResponse>[] => {
  const columns: ColumnDef<OutcomeItemResponse>[] = [
    {
      accessorKey: "Баркод",
      accessorFn: (product) => product.barcodeId!,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Баркод" />,
      cell: ({ row }) => (
        <Link href={`/infos/barcodes/${row.original.barcodeId}`} className="font-semibold hover:text-info">
          {row.original.barcodeId}
        </Link>
      ),
      footer: ({ table }) => <div>{table.getFilteredRowModel().rows.length}</div>,
      enableSorting: false,
    },
    {
      accessorKey: "Барааны код",
      accessorFn: (product) => product.productSku!,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Барааны код" />,
      cell: ({ row }) => (
        <Link href={`/infos/products/${row.original.productId}`} className="font-semibold hover:text-info">
          {row.original.productSku}
        </Link>
      ),
      enableSorting: false,
    },
    {
      accessorKey: "Барааны нэр",
      accessorFn: (product) => product.productName,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Барааны нэр" />,
      cell: ({ row }) => {
        return <>{row.original.productName}</>
      },
      enableSorting: false,
    },
    {
      accessorKey: "Барааны үзүүлэлт 1",
      accessorFn: (product) => product.productProperty1!,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Барааны үзүүлэлт 1" />,
      cell: ({ row }) => <div>{row.original.productProperty1}</div>,
      enableSorting: false,
    },
    {
      accessorKey: "Зарлагын тоо хэмжээ",
      accessorFn: (product) => product.outcomeQuantity,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Зарлагын тоо хэмжээ" className="justify-end" />
      ),
      cell: ({ row }) => (
        <div className="px-4 text-right">{row.original.outcomeQuantity.toLocaleString()}</div>
      ),
      footer: ({ table }) => (
        <div className="px-4 text-right">
          {table
            .getFilteredRowModel()
            .rows.reduce((total, row) => total + row.original.outcomeQuantity, 0)
            .toLocaleString()}
        </div>
      ),
      enableSorting: false,
    },
  ]

  return columns
}
