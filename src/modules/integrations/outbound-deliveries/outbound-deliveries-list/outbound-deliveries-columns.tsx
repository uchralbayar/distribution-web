import { SendComponent } from "../../../../components/send-component"
import { OutboundDeliveriesResponse } from "./outbound-deliveries-schema"
import { ResendToSapButton } from "./resend-buttons/resend-to-sap/resend-to-sap-button"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

interface IProps {
  onChanged: () => void
}

export const OutboundDeliveriesColumns = ({
  onChanged,
}: IProps): ColumnDef<OutboundDeliveriesResponse>[] => [
  {
    accessorKey: "Компани хоорондын худалдан авалтын захиалгын дугаар",
    accessorFn: (value) => value.number,
    header: ({ column }) => (
      <DataTableColumnHeader title="Компани хоорондын худалдан авалтын захиалгын дугаар" column={column} />
    ),
    cell: ({ row }) => (
      <Link
        href={`/integrations/outbound-deliveries/${row.original.id}`}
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
    accessorFn: (value) => value.storageCode,
    header: ({ column }) => <DataTableColumnHeader title="Байршил" column={column} />,
    cell: ({ row }) => <div>{`${row.original.storageCode} - ${row.original.storageName}`}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Хүлээн авах байршил",
    accessorFn: (value) => value.receiveStorageCode,
    header: ({ column }) => <DataTableColumnHeader title="Хүлээн авах байршил" column={column} />,
    cell: ({ row }) => (
      <div>{`${row.original.receiveStorageCode} - ${row.original.receiveStorageName}`}</div>
    ),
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
    accessorKey: "Худалдан авалтын захиалгын дугаар",
    accessorFn: (value) => value.purchaseOrderNumber,
    header: ({ column }) => (
      <DataTableColumnHeader title="Худалдан авалтын захиалгын дугаар" column={column} />
    ),
    cell: ({ row }) => (
      <Link
        href={`/integrations/purchase-orders/${row.original.id}`}
        className="font-semibold hover:text-info"
      >
        {row.original.purchaseOrderNumber}
      </Link>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Илгээх",
    accessorFn: (value) => value.sendToSap.status.description,
    header: ({ column }) => <DataTableColumnHeader title="Илгээх" column={column} />,
    cell: ({ row }) => (
      <SendComponent
        status={row.original.sendToSap.status}
        value={row.original.sendToSap.value}
        error={row.original.sendToSap.error}
        isSap
      >
        <ResendToSapButton outboundDeliveryId={row.original.id} onDataChanged={onChanged} />
      </SendComponent>
    ),
    enableSorting: false,
  },
]
