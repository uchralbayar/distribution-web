import { OrderCustomerInformationComponent } from "./components/order-customer-information"
import { OrderPriorityComponent } from "./components/order-priority"
import { OrderStatusComponent } from "./components/order-status"
import { OrderTypeComponent } from "./components/order-type"
import { OrderResponse } from "./order-schema"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ProgressBar } from "@/components/progress-bar"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

interface IProps {
  onChanged: () => void
}

const OrderColumns = ({ onChanged }: IProps): ColumnDef<OrderResponse>[] => [
  {
    accessorKey: "Захиалгын дугаар",
    accessorFn: (order) => order.number,
    header: ({ column }) => <DataTableColumnHeader title="Захиалгын дугаар" column={column} />,
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/orders/${row.original.id}`} className="hover:text-info">
          {row.original.number}
        </Link>
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Огноо",
    accessorFn: (order) => order.date,
    header: ({ column }) => <DataTableColumnHeader title="Огноо" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original.date}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Хүргэгдэх огноо",
    accessorFn: (x) => x.resource3,
    header: ({ column }) => <DataTableColumnHeader title="Хүргэгдэх огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.resource3}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Төрөл",
    accessorFn: (order) => order.type.id.toString(),
    header: ({ column }) => <DataTableColumnHeader column={column} title="Төрөл" />,
    cell: ({ row }) =>
      OrderTypeComponent({ type: row.original.type, movementType: row.original.movementType }),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
    enableSorting: false,
  },
  {
    accessorKey: "Чухалын зэрэг",
    accessorFn: (order) => order.priority.id.toString(),
    header: ({ column }) => <DataTableColumnHeader column={column} title="Чухалын зэрэг" />,
    cell: ({ row }) => OrderPriorityComponent(row.original.priority),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
    enableSorting: false,
  },
  {
    accessorKey: "Харилцагчийн мэдээлэл",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Харилцагчийн мэдээлэл" />,
    cell: ({ row }) =>
      OrderCustomerInformationComponent({
        customerName: row.original.customerCode
          ? `${row.original.customerCode} - ${row.original.customerName}`
          : row.original.customerName,
        customerPhones: row.original.customerPhones,
        customerAddress: row.original.customerAddress,
        customerNote: row.original.customerNote,
      }),
    enableSorting: false,
  },
  {
    accessorKey: "Бэлтгэх байршлын мэдээлэл",
    accessorFn: (order) => order.fromStorages,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Бэлтгэх байршлын мэдээлэл" />,
    cell: ({ row }) => (
      <div className="flex flex-col">
        {row.original.fromStorages.map((fromStorage, idx) => (
          <span key={idx} className="max-w-[150px] truncate">
            {fromStorage}
          </span>
        ))}
      </div>
    ),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
    enableSorting: false,
  },
  {
    accessorKey: "Нөөц талбар 1",
    accessorFn: (x) => x.resource1,
    header: ({ column }) => <DataTableColumnHeader title="Нөөц талбар 1" column={column} />,
    cell: ({ row }) => <div>{row.original.resource1}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нөөц талбар 2",
    accessorFn: (x) => x.resource2,
    header: ({ column }) => <DataTableColumnHeader title="Нөөц талбар 2" column={column} />,
    cell: ({ row }) => <div>{row.original.resource2}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Хүргэгдэх огноо",
    accessorFn: (x) => x.resource3,
    header: ({ column }) => <DataTableColumnHeader title="Хүргэгдэх огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.resource3}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "External ID",
    accessorFn: (x) => x.externalId,
    header: ({ column }) => <DataTableColumnHeader title="External ID" column={column} />,
    cell: ({ row }) => <div>{row.original.externalId}</div>,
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
    accessorKey: "Бараа бэлтгэх процесс",
    accessorFn: (or) => or.preparationProgress,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Бараа бэлтгэх процесс" />,
    cell: ({ row }) => (
      <ProgressBar className="min-w-[50px]" value={(row.original.preparationProgress ?? 0) * 100} />
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Хүргэлтийн процесс",
    accessorFn: (or) => or.deliveryProgress,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Хүргэлтийн процесс" />,
    cell: ({ row }) => (
      <ProgressBar className="min-w-[50px]" value={(row.original.deliveryProgress ?? 0) * 100} />
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Нийт барааны тоо",
    accessorFn: (order) => order.skuCount,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт барааны тоо" className="max-w-[70px]" />
    ),
    cell: ({ row }) => (
      <div className="max-w-[70px] truncate px-4 text-right">{row.original.skuCount.toLocaleString()}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Нийт тоо хэмжээ",
    accessorFn: (order) => order.totalQuantity,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт тоо хэмжээ" className="max-w-[70px]" />
    ),
    cell: ({ row }) => (
      <div className="max-w-[70px] truncate px-4 text-right">
        {row.original.totalQuantity.toLocaleString()}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Төлөв",
    accessorFn: (order) => order.status.id.toString(),
    header: ({ column }) => <DataTableColumnHeader column={column} title="Төлөв" />,
    cell: ({ row }) => OrderStatusComponent(row.original.status),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн байршил",
    accessorFn: (order) => order.createdByStorageId,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Үүсгэсэн байршил" />,
    cell: ({ row }) => (
      <div className="max-w-[120px] truncate">
        {row.original.createdByStorageCode} - {row.original.createdByStorageName}
      </div>
    ),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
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
    accessorKey: "Устгасан шалтгаан",
    accessorFn: (order) => order.deletedReasonType,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Устгасан шалтгаан" />,
    cell: ({ row }) => (
      <div className="text-xs">
        {row.original.deletedReasonType?.id == 9
          ? row.original.deletedReasonNote
          : row.original.deletedReasonType?.description}
      </div>
    ),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
    enableSorting: false,
  },
  {
    accessorKey: "isDeleted",
    accessorFn: (order) => order.isDeleted,
    cell: ({ row }) => row.original.isDeleted,
    enableHiding: false,
  },
  {
    accessorKey: "Устгасан хэрэглэгч",
    accessorFn: (distribute) => distribute.deletedBy,
    header: ({ column }) => <DataTableColumnHeader title="Устгасан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.deletedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Устгасан огноо",
    accessorFn: (distribute) => distribute.deletedOn,
    header: ({ column }) => <DataTableColumnHeader title="Устгасан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.deletedOn}</div>,
    enableSorting: false,
  },
  {
    id: "actions",
    cell: ({ row }) => <RowActions row={row} onChanged={onChanged} />,
  },
]

export default OrderColumns
