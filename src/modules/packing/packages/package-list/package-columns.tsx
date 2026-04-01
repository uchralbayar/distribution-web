import { PackageResponse } from "./package-schema"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { OrderCustomerInformationComponent } from "@/modules/orders/orders/components/order-list/components/order-customer-information"
import { ColumnDef } from "@tanstack/react-table"
import { MapPinIcon, StickyNoteIcon } from "lucide-react"
import Link from "next/link"
import React from "react"

const PackageColumns = (): ColumnDef<PackageResponse>[] => [
  {
    accessorKey: "Пакежийн дугаар",
    accessorFn: (packages) => packages.number,
    header: ({ column }) => <DataTableColumnHeader title="Пакежийн дугаар" column={column} />,
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/packages/${row.original.id}`} className="hover:text-info">
          {row.original.number}
        </Link>
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Огноо",
    accessorFn: (packages) => packages.date,
    header: ({ column }) => <DataTableColumnHeader title="Огноо" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original.date}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Товч мэдээлэл",
    accessorFn: (packages) => packages.description,
    header: ({ column }) => <DataTableColumnHeader title="Товч мэдээлэл" column={column} />,
    cell: ({ row }) => <div>{row.original.description}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Бэлтгэсэн байршил",
    accessorFn: (packages) => packages.fromStorageName,
    header: ({ column }) => <DataTableColumnHeader title="Бэлтгэсэн байршил" column={column} />,
    cell: ({ row }) => <div>{`${row.original.fromStorageCode} - ${row.original.fromStorageName}`}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Харилцагчийн мэдээлэл",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Харилцагчийн мэдээлэл" />,
    cell: ({ row }) =>
      OrderCustomerInformationComponent({
        customerName: row.original.customerName,
        customerPhones: row.original.customerPhones,
        customerAddress: row.original.customerAddress,
        customerNote: row.original.customerNote,
      }),
    enableSorting: false,
  },
  {
    accessorKey: "Захиалгын дугаар",
    accessorFn: (packages) => packages.orderNumber,
    header: () => "Захиалгын дугаар",
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/orders/${row.original.orderId}`} className="hover:text-info">
          {row.original.orderNumber}
        </Link>
      </div>
    ),
    enableSorting: false,
    size: 20,
  },
  {
    accessorKey: "Бараа гаргалтын дугаар",
    accessorFn: (packages) => packages.goodsIssueNumber,
    header: () => "Бараа гаргалтын дугаар",
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/goods-issues/${row.original.goodsIssueId}`} className="hover:text-info">
          {row.original.goodsIssueNumber}
        </Link>
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Түгээлтийн дугаар",
    accessorFn: (packages) => packages.distributeNumber,
    header: () => "Түгээлтийн дугаар",
    cell: ({ row }) => <div>{row.original.distributeNumber ?? "-"}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Барааны тоо",
    accessorFn: (order) => order.skuCount,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Барааны тоо" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4  text-right">{row.original.skuCount.toLocaleString()}</div>,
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
    accessorKey: "Нийт хүлээн авсан тоо хэмжээ",
    accessorFn: (order) => order.totalReceivedQuantity,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт хүлээн авсан тоо хэмжээ" className="justify-end" />
    ),
    cell: ({ row }) => (
      <div className="px-4 text-right">{row.original.totalReceivedQuantity.toLocaleString()}</div>
    ),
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
    accessorKey: "Нийт жин (кг)",
    accessorFn: (product) => product.totalWeight,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт жин (кг)" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.totalWeight?.toLocaleString()}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нийт эзлэхүүн (м3)",
    accessorFn: (product) => product.totalVolume,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт эзлэхүүн (м3)" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.totalVolume?.toLocaleString()}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Төлөв",
    accessorFn: (packages) => packages.status.description,
    header: ({ column }) => <DataTableColumnHeader title="Төлөв" column={column} />,
    cell: ({ row }) => <div>{row.original.status.description}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн хэрэглэгч",
    accessorFn: (packages) => packages.createdBy,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.createdBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн огноо",
    accessorFn: (packages) => packages.createdOn,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.createdOn}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан хэрэглэгч",
    accessorFn: (packages) => packages.modifiedBy,
    header: ({ column }) => <DataTableColumnHeader title="Зассан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан огноо",
    accessorFn: (packages) => packages.modifiedOn,
    header: ({ column }) => <DataTableColumnHeader title="Зассан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedOn}</div>,
    enableSorting: false,
  },
  {
    id: "actions",
    cell: ({ row }) => <RowActions row={row} />,
  },
]

export default PackageColumns
