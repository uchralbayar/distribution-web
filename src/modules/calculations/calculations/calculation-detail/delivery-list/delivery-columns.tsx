import { CalculationResponse } from "../calculation-schema"
import { DeliveryResponse } from "./delivery-schema"
import SetDistanceButton from "./set-distance/set-distance-button"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

interface IProps {
  calculation: CalculationResponse
  onChanged: () => void
}

export const DeliveryColumns = ({ calculation, onChanged }: IProps): ColumnDef<DeliveryResponse>[] => [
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
    accessorKey: "Түгээлтийн дугаар",
    accessorFn: (p) => p.distributeNumber,
    header: () => "Түгээлтийн дугаар",
    cell: ({ row }) => (
      <Link
        href={`/distributes/${row.original.distributeId}`}
        className="hover:font-semibold hover:text-info"
      >
        {row.original.distributeNumber}
      </Link>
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
    id: "actions",
    cell: ({ row }) => {
      return (
        <div className="flex items-center justify-end gap-3">
          <SetDistanceButton
            calculation={calculation}
            item={row.original}
            onItemUpdated={() => onChanged()}
          />
        </div>
      )
    },
  },
]
