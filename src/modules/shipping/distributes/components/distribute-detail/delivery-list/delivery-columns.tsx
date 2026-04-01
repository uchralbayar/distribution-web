import { DistributeResponse } from "../distribute-schema"
import { DeliveryResponse } from "./delivery-schema"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

export const DeliveryColumns = (): ColumnDef<DeliveryResponse>[] => [
  {
    accessorKey: "Хүргэлтийн дугаар",
    accessorFn: (p) => p.number,
    header: () => "Хүргэлтийн дугаар",
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/deliveries/${row.original.id}`} className="hover:text-info">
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
    accessorKey: "Захиалгын дугаар",
    accessorFn: (p) => p.orderNumber,
    header: ({ column }) => <DataTableColumnHeader title="Захиалгын дугаар" column={column} />,
    cell: ({ row }) => (
      <Link href={`/orders/${row.original.orderId}`} className="hover:font-semibold hover:text-info">
        {row.original.orderNumber}
      </Link>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Харилцагчийн нэр",
    accessorFn: (p) => p.customerName,
    header: ({ column }) => <DataTableColumnHeader title="Харилцагчийн нэр" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original.customerName}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Харилцагчийн утас",
    accessorFn: (p) => p.customerName,
    header: ({ column }) => <DataTableColumnHeader title="Харилцагчийн утас" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original.customerPhones.toString()}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Харилцагчийн хаяг",
    accessorFn: (p) => p.customerAddress?.description,
    header: ({ column }) => <DataTableColumnHeader title="Харилцагчийн хаяг" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original.customerAddress?.description}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Пакежийн тоо",
    accessorFn: (order) => order.packageCount,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Пакежийн тоо" className="justify-end text-right" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.packageCount.toLocaleString()}</div>,
    footer: ({ table }) => (
      <div className="px-4 text-right">
        {table
          .getFilteredRowModel()
          .rows.reduce((total, row) => total + row.original.packageCount, 0)
          .toLocaleString()}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Нийт тоо хэмжээ",
    accessorFn: (order) => order.totalQuantity,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт тоо хэмжээ" className="justify-end text-right" />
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
    accessorFn: (order) => order.totalReturnQuantity,
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Нийт буцаасан тоо хэмжээ"
        className="justify-end text-right"
      />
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
    accessorKey: "Явсан км",
    accessorFn: (order) => order.distance,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Явсан км" className="justify-end text-right" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.distance.toLocaleString()}</div>,
    footer: ({ table }) => (
      <div className="px-4 text-right">
        {table
          .getFilteredRowModel()
          .rows.reduce((total, row) => total + row.original.distance, 0)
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
    enableSorting: false,
  },
]
