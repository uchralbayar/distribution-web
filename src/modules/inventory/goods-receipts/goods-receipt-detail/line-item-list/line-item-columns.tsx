import { LineItemResponse } from "./line-item-schema"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

export const LineItemColumns = (): ColumnDef<LineItemResponse>[] => {
  const columns: ColumnDef<LineItemResponse>[] = [
    {
      accessorKey: "Баркод",
      accessorFn: (product) => product.barcodeId!,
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
      accessorFn: (product) => product.productSku!,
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
      accessorKey: "Тоо хэмжээ",
      accessorFn: (product) => product.quantity,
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
      accessorKey: "Хүлээн авсан тоо хэмжээ",
      accessorFn: (product) => product.receivedQuantity,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Хүлээн авсан тоо хэмжээ" className="justify-end" />
      ),
      cell: ({ row }) => (
        <div className="px-4 text-right">{row.original.receivedQuantity.toLocaleString()}</div>
      ),
      footer: ({ table }) => (
        <div className="px-4 text-right">
          {table
            .getFilteredRowModel()
            .rows.reduce((total, row) => total + row.original.receivedQuantity, 0)
            .toLocaleString()}
        </div>
      ),
      enableSorting: false,
    },
    {
      accessorKey: "Тайлбар",
      accessorFn: (product) => product.receivedCommentType?.id.toString(),
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Тайлбар" className="justify-end" />
      ),
      cell: ({ row }) => (
        <div className="px-4 text-right">{row.original.receivedCommentType?.description}</div>
      ),
      enableSorting: false,
    },
  ]

  return columns
}
