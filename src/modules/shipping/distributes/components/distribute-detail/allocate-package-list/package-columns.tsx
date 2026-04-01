import AddOrRemovePackageSwitch from "./add-or-remove-package-switch"
import { PackageResponse } from "./package-schema"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { Checkbox } from "@/components/ui/checkbox"
import { OrderCustomerInformationComponent } from "@/modules/orders/orders/components/order-list/components/order-customer-information"
import { OrderTypeComponent } from "@/modules/orders/orders/components/order-list/components/order-type"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

interface IProps {
  distributeId: string
  onAddedOrRemoved: () => void
}

export const PackageColumns = ({
  distributeId,
  onAddedOrRemoved,
}: IProps): ColumnDef<PackageResponse>[] => [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => {
          table.toggleAllPageRowsSelected(!!value)
        }}
        aria-label="Select all"
      />
    ),
    cell: ({ row, table }) => {
      return (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => {
            row.toggleSelected(!!value)
          }}
          aria-label="Select row"
        />
      )
    },
  },
  {
    accessorKey: "Пакежийн дугаар",
    accessorFn: (p) => p.number,
    header: ({ column }) => <DataTableColumnHeader title="Пакежийн дугаар" column={column} />,
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/packages/${row.original.id}`} className="hover:text-info">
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
    accessorKey: "Товч мэдээлэл",
    accessorFn: (p) => p.description,
    header: ({ column }) => <DataTableColumnHeader title="Товч мэдээлэл" column={column} />,
    cell: ({ row }) => <div className="max-w-[300px]">{row.original.description}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Бэлтгэсэн байршил",
    accessorFn: (p) => p.fromStorageId,
    header: ({ column }) => <DataTableColumnHeader title="Бэлтгэсэн байршил" column={column} />,
    cell: ({ row }) => <div>{`${row.original.fromStorageCode} - ${row.original.fromStorageName}`}</div>,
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
        customerName: row.original.customerName,
        customerPhones: row.original.customerPhones,
        customerAddress: row.original.customerAddress,
        customerNote: row.original.customerNote,
      }),
    filterFn: () => {
      return true
    },
    enableSorting: false,
  },
  {
    accessorKey: "Захиалгын дугаар",
    accessorFn: (p) => p.orderNumber,
    header: () => "Захиалгын дугаар",
    cell: ({ row }) => (
      <Link href={`/orders/${row.original.orderId}`} className="hover:font-semibold hover:text-info">
        {row.original.orderNumber}
      </Link>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Захиалгын төрөл",
    accessorFn: (p) => p.orderType.id.toString(),
    header: ({ column }) => <DataTableColumnHeader title="Захиалгын төрөл" column={column} />,
    cell: ({ row }) => OrderTypeComponent({ type: row.original.orderType }),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
    enableSorting: false,
  },
  {
    accessorKey: "Захиалгын үүсгэсэн байршил",
    accessorFn: (p) => p.orderCreatedByStorageId,
    header: ({ column }) => <DataTableColumnHeader title="Захиалгын үүсгэсэн байршил" column={column} />,
    cell: ({ row }) => (
      <div>{`${row.original.orderCreatedByStorageCode} - ${row.original.orderCreatedByStorageName}`}</div>
    ),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
    enableSorting: false,
  },
  {
    accessorKey: "Бараа гаргалтын дугаар",
    accessorFn: (p) => p.goodsIssueNumber,
    header: () => "Бараа гаргалтын дугаар",
    cell: ({ row }) => (
      <Link
        href={`/goods-issues/${row.original.goodsIssueId}`}
        className="hover:font-semibold hover:text-info"
      >
        {row.original.goodsIssueNumber}
      </Link>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Ачилтын дугаар",
    accessorFn: (p) => p.shipmentNumber,
    header: () => "Ачилтын дугаар",
    cell: ({ row }) => (
      <Link href={`/shipments/${row.original.shipmentId}`} className="hover:font-semibold hover:text-info">
        {row.original.shipmentNumber}
      </Link>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Хүргэлтийн дугаар",
    accessorFn: (p) => p.deliveryNumber,
    header: () => "Хүргэлтийн дугаар",
    cell: ({ row }) => (
      <Link href={`/deliveries/${row.original.deliveryId}`} className="hover:font-semibold hover:text-info">
        {row.original.deliveryNumber}
      </Link>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Аймаг, нийслэл",
    accessorFn: (p) => p.aimagId,
    header: ({ column }) => <DataTableColumnHeader title="Аймаг, нийслэл" column={column} />,
    cell: ({ row }) => <div>{row.original.aimagName}</div>,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
    enableSorting: false,
  },
  {
    accessorKey: "Сум, дүүрэг",
    accessorFn: (p) => p.soumId,
    header: ({ column }) => <DataTableColumnHeader title="Сум, дүүрэг" column={column} />,
    cell: ({ row }) => <div>{row.original.soumName}</div>,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
    enableSorting: false,
  },
  {
    accessorKey: "Барааны тоо",
    accessorFn: (p) => p.skuCount,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Барааны тоо" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4  text-right">{row.original.skuCount.toLocaleString()}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нийт тоо хэмжээ",
    accessorFn: (p) => p.totalQuantity,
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
    accessorFn: (p) => p.totalReturnQuantity,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт буцаасан тоо хэмжээ" className="justify-end" />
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
    accessorKey: "Нийт жин (кг)",
    accessorFn: (p) => p.totalWeight,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт жин (кг)" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.totalWeight.toLocaleString()}</div>,
    footer: ({ table }) => (
      <div className="px-4 text-right">
        {table
          .getFilteredRowModel()
          .rows.reduce((total, row) => total + row.original.totalWeight, 0)
          .toLocaleString()}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Нийт эзлэхүүн (м3)",
    accessorFn: (p) => p.totalVolume,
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
    accessorKey: "Тариф",
    accessorFn: (p) => p.tariff,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Тариф" className="justify-end" />,
    cell: ({ row }) => <div className="px-4 text-right">{row.original.tariff}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Шөнийн хүргэлт эсэх",
    accessorFn: (p) => p.isNightDelivery.toString(),
    header: ({ column }) => <DataTableColumnHeader column={column} title="Шөнийн хүргэлт эсэх" />,
    cell: ({ row }) => <div>{row.original.isNightDelivery ? "Тийм" : "Үгүй"}</div>,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
    enableSorting: false,
  },
  {
    accessorKey: "Төлөв",
    accessorFn: (p) => p.status.id.toString(),
    header: ({ column }) => <DataTableColumnHeader title="Төлөв" column={column} />,
    cell: ({ row }) => <div>{row.original.status.description}</div>,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
    enableSorting: false,
  },
  {
    id: "packageSwitch",
    header: "Хуваарилах эсэх",
    cell: ({ row }) => (
      <AddOrRemovePackageSwitch
        distributeId={distributeId}
        packageId={row.original.id}
        packageNumber={row.original.number}
        checked={row.original.isChoose}
        onSucceed={onAddedOrRemoved}
      />
    ),
  },
]
