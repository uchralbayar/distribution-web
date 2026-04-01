import { ProductResponse } from "./product-schema"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

export const ProductColumns = (): ColumnDef<ProductResponse>[] => {
  const columns: ColumnDef<ProductResponse>[] = [
    {
      accessorKey: "Захиалгын дугаар",
      accessorFn: (product) => product.orderNumber,
      header: () => "Захиалгын дугаар",
      cell: ({ row }) => (
        <Link href={`/orders/${row.original.orderId}`} className="hover:text-info">
          {row.original.orderNumber}
        </Link>
      ),
      footer: ({ table }) => <div>{table.getFilteredRowModel().rows.length}</div>,
      enableSorting: false,
    },
    {
      accessorKey: "Бараа гаргалтын дугаар",
      accessorFn: (product) => product.goodsIssueNumber,
      header: () => "Бараа гаргалтын дугаар",
      cell: ({ row }) => (
        <Link href={`/goods-issues/${row.original.goodsIssueId}`} className="hover:text-info">
          {row.original.goodsIssueNumber}
        </Link>
      ),
      enableSorting: false,
    },
    {
      accessorKey: "Харилцагч",
      accessorFn: (product) => product.customerId,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Харилцагч" />,
      cell: ({ row }) => (
        <div>
          {row.original.customerCode} - {row.original.customerName}
        </div>
      ),
      enableSorting: false,
    },
    {
      accessorKey: "Байршил",
      accessorFn: (product) => product.storageName,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Байршил" />,
      cell: ({ row }) => <div>{`${row.original.storageCode} - ${row.original.storageName}`}</div>,
      enableSorting: false,
    },
    {
      accessorKey: "Түгээлтийн дугаар",
      accessorFn: (product) => product.distributeNumber,
      header: () => "Түгээлтийн дугаар",
      cell: ({ row }) => (
        <Link href={`/distributes/${row.original.distributeId}`} className="hover:text-info">
          {row.original.distributeNumber}
        </Link>
      ),
      enableSorting: false,
    },
    {
      accessorKey: "Барааны код",
      accessorFn: (product) => product.productSku,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Барааны код" />,
      cell: ({ row }) => <div>{row.original.productSku}</div>,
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
      accessorKey: "Нэгж эзлэхүүн (м3)",
      accessorFn: (product) => product.productVolume,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Нэгж эзлэхүүн (м3)" className="justify-end" />
      ),
      cell: ({ row }) => (
        <div className="px-4 text-right">{row.original.productVolume.toLocaleString()}</div>
      ),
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
      accessorKey: "Явсан км",
      accessorFn: (product) => product.totalDistance,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Явсан км" className="justify-end" />
      ),
      cell: ({ row }) => (
        <div className="px-4 text-right">{row.original.totalDistance.toLocaleString()}</div>
      ),
      enableSorting: false,
    },
    {
      accessorKey: "Тариф",
      accessorFn: (product) => product.tariff,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Тариф" className="justify-end" />
      ),
      cell: ({ row }) => <div className="px-4 text-right">{row.original.tariff.toLocaleString()}</div>,
      enableSorting: false,
    },
    {
      accessorKey: "Нийт дүн",
      accessorFn: (product) => product.totalAmount,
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
  ]

  return columns
}
