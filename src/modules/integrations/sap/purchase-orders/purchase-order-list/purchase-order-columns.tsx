import { PurchaseOrderResponse } from "./purchase-order-schema"
import { RetrievePurchaseOrderPriceButton } from "./resend-buttons/retrieve-purchase-order-price/retrieve-purchase-order-price-button"
import { RetrievePurchaseOrderButton } from "./resend-buttons/retrieve-purchase-order/retrieve-purchase-order-button"
import { SendPurchaseOrderButton } from "./resend-buttons/send-purchase-order/send-purchase-order-button"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { RetrieveComponent } from "@/components/retrieve-component"
import { SendComponent } from "@/components/send-component"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

interface IProps {
  onChanged: () => void
}

export const PurchaseOrderColumns = ({ onChanged }: IProps): ColumnDef<PurchaseOrderResponse>[] => [
  {
    accessorKey: "Худалдан авалтын захиалгын дугаар",
    accessorFn: (value) => value.number,
    header: ({ column }) => (
      <DataTableColumnHeader title="Худалдан авалтын захиалгын дугаар" column={column} />
    ),
    cell: ({ row }) => (
      <Link
        href={`/integrations/purchase-orders/${row.original.id}`}
        className="font-semibold hover:text-info"
      >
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
    accessorKey: "Бэлтгэх байршил",
    accessorFn: (value) => value.fromStorageId,
    header: ({ column }) => <DataTableColumnHeader title="Бэлтгэх байршил" column={column} />,
    cell: ({ row }) => <div>{`${row.original.fromStorageCode} - ${row.original.fromStorageName}`}</div>,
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
    accessorKey: "Компани хооронд эсэх",
    accessorFn: (value) => value.isOutboundDelivery,
    header: ({ column }) => <DataTableColumnHeader title="Компани хооронд эсэх" column={column} />,
    cell: ({ row }) => <div>{row.original.isOutboundDelivery ? "Тийм" : "Үгүй"}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үнэ татах",
    accessorFn: (value) => value.priceRetrieve?.status.description,
    header: ({ column }) => <DataTableColumnHeader title="Үнэ татах" column={column} />,
    cell: ({ row }) =>
      row.original.priceRetrieve != null ? (
        <RetrieveComponent
          status={row.original.priceRetrieve.status}
          error={row.original.priceRetrieve.error}
        >
          <RetrievePurchaseOrderPriceButton purchaseOrder={row.original} onDataChanged={onChanged} />
        </RetrieveComponent>
      ) : (
        <></>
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
    accessorKey: "Илгээх",
    accessorFn: (value) => value.sendStatus.description,
    header: ({ column }) => <DataTableColumnHeader title="Илгээх" column={column} />,
    cell: ({ row }) => (
      <SendComponent status={row.original.sendStatus} error={row.original.sendError}>
        <SendPurchaseOrderButton purchaseOrder={row.original} onDataChanged={onChanged} />
      </SendComponent>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Татах",
    accessorFn: (value) => value.retrieveStatus.description,
    header: ({ column }) => <DataTableColumnHeader title="Татах" column={column} />,
    cell: ({ row }) => (
      <RetrieveComponent status={row.original.retrieveStatus} error={row.original.retrieveError}>
        <RetrievePurchaseOrderButton purchaseOrder={row.original} onDataChanged={onChanged} />
      </RetrieveComponent>
    ),
    enableSorting: false,
  },
]
