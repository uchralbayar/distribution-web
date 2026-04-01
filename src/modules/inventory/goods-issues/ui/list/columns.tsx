import { GoodsIssueSummaryResponse } from "../../data/contracts/GoodsIssueSummaryResponse"
import { GoodsIssueStatusComponent } from "./components/goods-issue-status"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ProgressBar } from "@/components/progress-bar"
import { OrderTypeComponent } from "@/modules/orders/orders/components/order-list/components/order-type"
import { ColumnDef } from "@tanstack/react-table"
import { MapPinIcon } from "lucide-react"
import Link from "next/link"
import React from "react"

export const GoodsIssueColumns: ColumnDef<GoodsIssueSummaryResponse>[] = [
  {
    accessorKey: "Бараа гаргалтын дугаар",
    accessorFn: (goodsIssue) => goodsIssue.number,
    header: ({ column }) => <DataTableColumnHeader title="Бараа гаргалтын дугаар" column={column} />,
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/goods-issues/${row.original.id}`} className="hover:text-info">
          {row.original.number}
        </Link>
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Огноо",
    accessorFn: (goodsIssue) => goodsIssue.date,
    header: ({ column }) => <DataTableColumnHeader title="Огноо" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original.date}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Брендын нэрс",
    accessorFn: (goodsIssue) => goodsIssue.brandNames,
    header: ({ column }) => <DataTableColumnHeader title="Брендын нэрс" column={column} />,
    cell: ({ row }) => (
      <div className="group max-w-[120px] cursor-pointer">
        <p className="truncate group-hover:overflow-visible group-hover:text-clip group-hover:whitespace-normal">
          {row.original.brandNames}
        </p>
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Бэлтгэх байршил",
    accessorFn: (goodsIssue) => goodsIssue.fromStorageName,
    header: ({ column }) => <DataTableColumnHeader title="Бэлтгэх байршил" column={column} />,
    cell: ({ row }) => <div>{`${row.original.fromStorageCode} - ${row.original.fromStorageName}`}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Бараа бэлтгэгч",
    accessorFn: (goodsIssue) => goodsIssue.goodsPreparerName,
    header: ({ column }) => <DataTableColumnHeader title="Бараа бэлтгэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.goodsPreparerName}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Бэлтгэн нийлүүлэгч",
    accessorFn: (goodsIssue) => goodsIssue.vendorId,
    header: ({ column }) => <DataTableColumnHeader title="Бэлтгэн нийлүүлэгч" column={column} />,
    cell: ({ row }) => <div>{`${row.original.vendorCode} - ${row.original.vendorName}`}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Захиалгын дугаар",
    accessorFn: (goodsIssue) => goodsIssue.orderNumber,
    header: ({ column }) => <DataTableColumnHeader title="Захиалгын дугаар" column={column} />,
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
    accessorKey: "Захиалгын төрөл",
    accessorFn: (goodsIssue) => goodsIssue.orderType.id.toString(),
    header: ({ column }) => <DataTableColumnHeader title="Захиалгын төрөл" column={column} />,
    cell: ({ row }) =>
      OrderTypeComponent({ type: row.original.orderType, movementType: row.original.movementType }),
    enableSorting: false,
  },
  {
    accessorKey: "Захиалгын үүсгэсэн байршил",
    accessorFn: (goodsIssue) => goodsIssue.orderCreatedByStorageName,
    header: ({ column }) => <DataTableColumnHeader title="Захиалгын үүсгэсэн байршил" column={column} />,
    cell: ({ row }) => (
      <div>{`${row.original.orderCreatedByStorageCode} - ${row.original.orderCreatedByStorageName}`}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Харилцагчийн хаяг",
    accessorFn: (goodsIssue) => goodsIssue.customerAddress,
    header: ({ column }) => <DataTableColumnHeader title="Харилцагчийн хаяг" column={column} />,
    cell: ({ row }) =>
      row.original.customerAddress && (
        <div className="flex items-center space-x-2">
          <MapPinIcon className="h-3 w-3" />
          <span className="italic">{row.original.customerAddress}</span>
        </div>
      ),
    enableSorting: false,
  },
  {
    accessorKey: "Шууд бараа бэлтгэсэн болох эсэх",
    accessorFn: (x) => x.isPreparedImmediately,
    header: ({ column }) => (
      <DataTableColumnHeader title="Шууд бараа бэлтгэсэн болох эсэх" column={column} />
    ),
    cell: ({ row }) => <div>{row.original.isPreparedImmediately ? "Тийм" : "Үгүй"}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Барааны тоо",
    accessorFn: (order) => order.skuCount,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Барааны тоо" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.skuCount.toLocaleString()}</div>,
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
    accessorKey: "Нийт бэлтгэсэн тоо хэмжээ",
    accessorFn: (order) => order.totalPreparedQuantity,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт бэлтгэсэн тоо хэмжээ" className="justify-end" />
    ),
    cell: ({ row }) => (
      <div className="px-4 text-right">{row.original.totalPreparedQuantity.toLocaleString()}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Пакежлах процесс",
    accessorFn: (or) => or.packingProgress,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Пакежлах процесс" />,
    cell: ({ row }) => (
      <div className="min-w-[50px]">
        <ProgressBar value={(row.original.packingProgress ?? 0) * 100} />
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Хүргэлтийн процесс",
    accessorFn: (or) => or.deliveryProgress,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Хүргэлтийн процесс" />,
    cell: ({ row }) => (
      <div className="min-w-[50px]">
        <ProgressBar value={(row.original.deliveryProgress ?? 0) * 100} />
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Шөнийн хүргэлт эсэх",
    accessorFn: (goodsIssue) => goodsIssue.isNightDelivery,
    header: ({ column }) => <DataTableColumnHeader title="Шөнийн хүргэлт эсэх" column={column} />,
    cell: ({ row }) => <div>{row.original.isNightDelivery ? "Тийм" : "Үгүй"}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Төлөв",
    accessorFn: (goodsIssue) => goodsIssue.status.description,
    header: ({ column }) => <DataTableColumnHeader title="Төлөв" column={column} />,
    cell: ({ row }) => GoodsIssueStatusComponent(row.original.status),
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн хэрэглэгч",
    accessorFn: (goodsIssue) => goodsIssue.createdBy,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.createdBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн огноо",
    accessorFn: (goodsIssue) => goodsIssue.createdOn,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.createdOn}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан хэрэглэгч",
    accessorFn: (goodsIssue) => goodsIssue.modifiedBy,
    header: ({ column }) => <DataTableColumnHeader title="Зассан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан огноо",
    accessorFn: (goodsIssue) => goodsIssue.modifiedOn,
    header: ({ column }) => <DataTableColumnHeader title="Зассан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedOn}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Бэлдсэн хэрэглэгч",
    accessorFn: (goodsIssue) => goodsIssue.preparedBy,
    header: ({ column }) => <DataTableColumnHeader title="Бэлдсэн хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.preparedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Бэлдсэн огноо",
    accessorFn: (goodsIssue) => goodsIssue.preparedOn,
    header: ({ column }) => <DataTableColumnHeader title="Бэлдсэн огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.preparedOn}</div>,
    enableSorting: false,
  },
  {
    id: "actions",
    cell: ({ row }) => (
      <div className="flex justify-end">
        <RowActions entity={row.original} />
      </div>
    ),
    maxSize: 20,
  },
]
