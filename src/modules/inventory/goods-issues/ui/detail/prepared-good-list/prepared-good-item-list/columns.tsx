import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { PreparedGoodItemResponse } from "@/modules/inventory/goods-issues/data/contracts/PreparedGoodItemResponse"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

export const PreparedGoodItemColumns: ColumnDef<PreparedGoodItemResponse>[] = [
  {
    accessorKey: "Баркод",
    accessorFn: (product) => product.barcodeId,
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
    accessorFn: (product) => product.productSku,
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
    cell: ({ row }) => <div>{row.original.productProperty1 ?? "-"}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Бэлтгэсэн тоо хэмжээ",
    accessorFn: (product) => product.quantity,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Бэлтгэсэн тоо хэмжээ" className="justify-end" />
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
    accessorKey: "Тайлбар",
    accessorFn: (product) => product.commentType?.id.toString(),
    header: ({ column }) => <DataTableColumnHeader column={column} title="Тайлбар" />,
    cell: ({ row }) => <div>{row.original.commentType?.description ?? "-"}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Орлуулсан баркод",
    accessorFn: (product) => product.replacedBarcode,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Орлуулсан баркод" />,
    cell: ({ row }) => <div>{row.original.replacedBarcode ?? "-"}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Орлуулсан тоо хэмжээ",
    accessorFn: (product) => product.replacedQuantity,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Орлуулсан тоо хэмжээ" className="justify-end" />
    ),
    cell: ({ row }) => (
      <div className="px-4 text-right">{row.original.replacedQuantity.toLocaleString()}</div>
    ),
    footer: ({ table }) => (
      <div className="px-4 text-right">
        {table
          .getFilteredRowModel()
          .rows.reduce((total, row) => total + row.original.replacedQuantity, 0)
          .toLocaleString()}
      </div>
    ),
    enableSorting: false,
  },
]
