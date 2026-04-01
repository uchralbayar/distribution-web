import { DeliveryResponse } from "./delivery-schema"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

const DeliveryColumns = (): ColumnDef<DeliveryResponse>[] => [
  {
    accessorKey: "Хүргэлтийн дугаар",
    accessorFn: (distribute) => distribute.number,
    header: () => "Хүргэлтийн дугаар",
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/deliveries/${row.original.id}`} className="hover:text-info">
          {row.original.number}
        </Link>
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Огноо",
    accessorFn: (distribute) => distribute.date,
    header: ({ column }) => <DataTableColumnHeader title="Огноо" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original.date}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Харилцагчийн нэр",
    accessorFn: (distribute) => distribute.customerName,
    header: ({ column }) => <DataTableColumnHeader title="Харилцагчийн нэр" column={column} />,
    cell: ({ row }) => <div>{row.original.customerName}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Харилцагчийн утас",
    accessorFn: (distribute) => distribute.customerPhones,
    header: ({ column }) => <DataTableColumnHeader title="Харилцагчийн утас" column={column} />,
    cell: ({ row }) => (
      <div className="max-w-[120px] truncate">{row.original.customerPhones?.toString()}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Харилцагчийн хаяг",
    accessorFn: (distribute) => distribute.customerAddress,
    header: ({ column }) => <DataTableColumnHeader title="Харилцагчийн хаяг" column={column} />,
    cell: ({ row }) => <div>{row.original.customerAddress?.description}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Захиалгын дугаар",
    accessorFn: (distribute) => distribute.orderNumber,
    header: () => "Захиалгын дугаар",
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/orders/${row.original.orderId}`} className="hover:text-info">
          {row.original.orderNumber}
        </Link>
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Түгээлтийн дугаар",
    accessorFn: (distribute) => distribute.distributeNumber,
    header: () => "Түгээлтийн дугаар",
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/distributes/${row.original.distributeId}`} className="hover:text-info">
          {row.original.distributeNumber}
        </Link>
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Жолоочийн нэр",
    accessorFn: (distribute) => distribute.driverName,
    header: ({ column }) => <DataTableColumnHeader title="Жолоочийн нэр" column={column} />,
    cell: ({ row }) => <div>{row.original.driverName}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Жолоочийн утас",
    accessorFn: (distribute) => distribute.driverPhones,
    header: ({ column }) => <DataTableColumnHeader title="Жолоочийн утас" column={column} />,
    cell: ({ row }) => (
      <div className="max-w-[120px] truncate">{row.original.driverPhones?.toString()}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Түгээгчийн нэр",
    accessorFn: (distribute) => distribute.distributorName,
    header: ({ column }) => <DataTableColumnHeader title="Түгээгчийн нэр" column={column} />,
    cell: ({ row }) => <div>{row.original.distributorName}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Түгээгчийн утас",
    accessorFn: (distribute) => distribute.distributorPhones,
    header: ({ column }) => <DataTableColumnHeader title="Түгээгчийн утас" column={column} />,
    cell: ({ row }) => (
      <div className="max-w-[120px] truncate">{row.original.distributorPhones?.toString()}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Пакежийн тоо",
    accessorFn: (order) => order.packageCount,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Пакежийн тоо" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4  text-right">{row.original.packageCount.toLocaleString()}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нийт тоо хэмжээ",
    accessorFn: (order) => order.totalQuantity,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт тоо хэмжээ" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.totalQuantity.toLocaleString()}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нийт буцаасан тоо хэмжээ",
    accessorFn: (order) => order.totalReturnQuantity,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт буцаасан тоо хэмжээ" className="justify-end" />
    ),
    cell: ({ row }) => (
      <div className="px-4 text-right">{row.original.totalReturnQuantity.toLocaleString()}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Мессеж илгээсэн огноо",
    accessorFn: (distribute) => distribute.messageSendingOn,
    header: ({ column }) => <DataTableColumnHeader title="Мессеж илгээсэн огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.messageSendingOn}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Мессежийн төлөв",
    accessorFn: (distribute) => distribute.messageStatus.description,
    header: ({ column }) => <DataTableColumnHeader title="Мессежийн төлөв" column={column} />,
    cell: ({ row }) => <div>{row.original.messageStatus.description}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Төлөв",
    accessorFn: (distribute) => distribute.status.description,
    header: ({ column }) => <DataTableColumnHeader title="Төлөв" column={column} />,
    cell: ({ row }) => <div>{row.original.status.description}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн хэрэглэгч",
    accessorFn: (distribute) => distribute.createdBy,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.createdBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн огноо",
    accessorFn: (distribute) => distribute.createdOn,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.createdOn}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан хэрэглэгч",
    accessorFn: (distribute) => distribute.modifiedBy,
    header: ({ column }) => <DataTableColumnHeader title="Зассан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан огноо",
    accessorFn: (distribute) => distribute.modifiedOn,
    header: ({ column }) => <DataTableColumnHeader title="Зассан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedOn}</div>,
    enableSorting: false,
  },
  {
    id: "actions",
    cell: ({ row }) => <RowActions row={row} />,
  },
]

export default DeliveryColumns
