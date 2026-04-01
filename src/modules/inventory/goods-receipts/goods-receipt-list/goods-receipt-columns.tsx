import { GoodsReceiptResponse } from "./goods-receipt-schema"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { OrderTypeComponent } from "@/modules/orders/orders/components/order-list/components/order-type"
import { CheckCircleTwoTone, InfoCircleTwoTone, PlusCircleTwoTone } from "@ant-design/icons"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

const GoodsReceiptColumns = (): ColumnDef<GoodsReceiptResponse>[] => [
  {
    accessorKey: "Хүлээн авалтын дугаар",
    accessorFn: (x) => x.number,
    header: ({ column }) => <DataTableColumnHeader title="Хүлээн авалтын дугаар" column={column} />,
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/goods-receipts/${row.original.id}`} className="hover:text-info">
          {row.original.number}
        </Link>
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Огноо",
    accessorFn: (x) => x.date,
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
    accessorKey: "Хүлээн авах байршил",
    accessorFn: (x) => x.storageName,
    header: ({ column }) => <DataTableColumnHeader title="Хүлээн авах байршил" column={column} />,
    cell: ({ row }) => (
      <div>
        {row.original.storageCode} - {row.original.storageName}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Бэлтгэсэн байршил",
    accessorFn: (goodsIssue) => goodsIssue.fromStorageName,
    header: ({ column }) => <DataTableColumnHeader title="Бэлтгэсэн байршил" column={column} />,
    cell: ({ row }) => <div>{`${row.original.fromStorageCode} - ${row.original.fromStorageName}`}</div>,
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
    accessorKey: "Бараа гаргалтын дугаар",
    accessorFn: (x) => x.goodsIssueNumber,
    header: ({ column }) => <DataTableColumnHeader title="Бараа гаргалтын дугаар" column={column} />,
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
    accessorKey: "Төлөв",
    accessorFn: (x) => x.status.description,
    header: ({ column }) => <DataTableColumnHeader title="Төлөв" column={column} />,
    cell: ({ row }) => {
      const statusDescription = row.original.status.description

      let statusColor = ""
      let statusIcon = null

      if (statusDescription === "Үүссэн") {
        statusIcon = <PlusCircleTwoTone twoToneColor="#3b82f6" />
      } else if (statusDescription === "Хүргэж буй...") {
        statusIcon = <InfoCircleTwoTone twoToneColor="#fb923c" />
      } else {
        statusIcon = <CheckCircleTwoTone twoToneColor="#22c55e" />
      }

      return (
        <div className={`flex w-28 items-center justify-start gap-2 font-medium ${statusColor}`}>
          {statusIcon}
          {statusDescription}
        </div>
      )
    },
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн хэрэглэгч",
    accessorFn: (x) => x.createdBy,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.createdBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн огноо",
    accessorFn: (x) => x.createdOn,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.createdOn}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан хэрэглэгч",
    accessorFn: (x) => x.modifiedBy,
    header: ({ column }) => <DataTableColumnHeader title="Зассан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан огноо",
    accessorFn: (x) => x.modifiedOn,
    header: ({ column }) => <DataTableColumnHeader title="Зассан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedOn}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Хүлээн авсан хэрэглэгч",
    accessorFn: (x) => x.receivedBy,
    header: ({ column }) => <DataTableColumnHeader title="Хүлээн авсан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.receivedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Хүлээн авсан огноо",
    accessorFn: (x) => x.receivedOn,
    header: ({ column }) => <DataTableColumnHeader title="Хүлээн авсан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.receivedOn}</div>,
    enableSorting: false,
  },
  {
    id: "actions",
    cell: ({ row }) => <RowActions row={row} />,
  },
]

export default GoodsReceiptColumns
