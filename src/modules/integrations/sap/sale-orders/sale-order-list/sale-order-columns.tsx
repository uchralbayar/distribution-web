import { SendSaleOrderButton } from "../send-sale-order/send-sale-order-button"
import { SapSaleOrderResponse } from "./sale-order-schema"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { getErrorMessage } from "@/lib/error-deserialize"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

interface IProps {
  onChanged: () => void
}

export const SapSaleOrderColumns = ({ onChanged }: IProps): ColumnDef<SapSaleOrderResponse>[] => [
  {
    accessorKey: "Борлуулалтын захиалгын дугаар",
    accessorFn: (value) => value.number,
    header: ({ column }) => <DataTableColumnHeader title="Борлуулалтын захиалгын дугаар" column={column} />,
    cell: ({ row }) => (
      <Link href={`/integrations/sale-orders/${row.original.id}`} className="font-semibold hover:text-info">
        {row.original.number}
      </Link>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Огноо",
    accessorFn: (value) => value.date,
    header: ({ column }) => <DataTableColumnHeader title="Огноо" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original.date}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Байршил",
    accessorFn: (value) => value.storageId,
    header: ({ column }) => <DataTableColumnHeader title="Байршил" column={column} />,
    cell: ({ row }) => <div>{`${row.original.storageCode} - ${row.original.storageName}`}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Харилцагч",
    accessorFn: (value) => value.customerId,
    header: ({ column }) => <DataTableColumnHeader title="Харилцагч" column={column} />,
    cell: ({ row }) => <div>{`${row.original.customerCode} - ${row.original.customerName}`}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Бэлтгэн нийлүүлэгч",
    accessorFn: (value) => value.vendorId,
    header: ({ column }) => <DataTableColumnHeader title="Бэлтгэн нийлүүлэгч" column={column} />,
    cell: ({ row }) => (
      <div>{row.original.vendorId ? `${row.original.vendorCode} - ${row.original.vendorName}` : "-"}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Захиалгын дугаар",
    accessorFn: (value) => value.orderNumber,
    header: ({ column }) => <DataTableColumnHeader title="Захиалгын дугаар" column={column} />,
    cell: ({ row }) => (
      <Link href={`/orders/${row.original.orderId}`} className="font-semibold hover:text-info">
        {row.original.orderNumber}
      </Link>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Захиалгын үүсгэсэн байршил",
    accessorFn: (value) => value.orderCreatedByStorageId,
    header: ({ column }) => <DataTableColumnHeader title="Захиалгын үүсгэсэн байршил" column={column} />,
    cell: ({ row }) => (
      <div>{`${row.original.orderCreatedByStorageCode} - ${row.original.orderCreatedByStorageName}`}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "SAP дугаар",
    accessorFn: (value) => value.sapNumber,
    header: ({ column }) => <DataTableColumnHeader title="SAP дугаар" column={column} />,
    cell: ({ row }) => <div>{row.original.sapNumber}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Илгээх төлөв",
    accessorFn: (value) => value.sendStatus.description,
    header: ({ column }) => <DataTableColumnHeader title="Илгээх төлөв" column={column} />,
    cell: ({ row }) => {
      return (
        <div className="flex items-center">
          <div
            className={`w-full rounded border p-1 text-center text-xs ${getStatusColorClassName(
              row.original.sendStatus.id
            )}`}
          >
            {row.original.sendStatus.description}
          </div>
          <div className="pl-2">
            <SendSaleOrderButton saleOrder={row.original} onDataChanged={onChanged} />
          </div>
        </div>
      )
    },
    enableSorting: false,
  },
  {
    accessorKey: "Илгээхэд гарсан алдаа",
    accessorFn: (value) => value.sendError,
    header: ({ column }) => <DataTableColumnHeader title="Илгээхэд гарсан алдаа" column={column} />,
    cell: ({ row }) => <div>{getErrorMessage(row.original.sendError)}</div>,
    enableSorting: false,
  },
]

const getStatusColorClassName = (statusId: number) =>
  statusId === 3
    ? "text-green-600 border-green-600 bg-green-100"
    : statusId === 1
    ? "text-yellow-600 border-yellow-600 bg-yellow-100"
    : statusId === 0
    ? "text-gray-600 border-gray-600 bg-gray-100"
    : "text-red-600 border-red-600 bg-red-100"
