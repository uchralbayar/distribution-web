import { CalculationResponse } from "../calculation-schema"
import CalculateDistanceButton from "./calculate-distance/calculate-distance-button"
import { PackageResponse } from "./package-schema"
import SetTariffButton from "./set-tariff/set-tariff-button"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

interface IProps {
  calculation: CalculationResponse
  onAddedOrRemoved: () => void
}

export const PackageColumns = ({ calculation, onAddedOrRemoved }: IProps): ColumnDef<PackageResponse>[] => [
  {
    accessorKey: "Пакежийн дугаар",
    accessorFn: (p) => p.number,
    header: () => "Пакежийн дугаар",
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
    accessorKey: "Тариф",
    accessorFn: (p) => p.tariff,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Тариф" className="justify-end" />,
    cell: ({ row }) => <div className="px-4 text-right">{row.original.tariff}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Явсан км",
    accessorFn: (p) => p.distance,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Явсан км" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.distance}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Явсан км-ийн тооцооллын төлөв",
    accessorFn: (p) => p.calculateDistanceStatus.id,
    header: ({ column }) => <DataTableColumnHeader title="Явсан км-ийн тооцооллын төлөв" column={column} />,
    cell: ({ row }) => {
      const calculateDistanceStatus = row.original.calculateDistanceStatus.description

      const statusColor =
        calculateDistanceStatus === "Амжилттай"
          ? "text-green-600 border-green-600 bg-green-100"
          : calculateDistanceStatus === "Тооцоолж байна."
          ? "text-yellow-600 border-yellow-600 bg-yellow-100"
          : calculateDistanceStatus === "None"
          ? "text-gray-600 border-gray-600 bg-gray-100"
          : "text-red-600 border-red-600 bg-red-100"
      return (
        <div className={` ${statusColor} rounded border p-1 text-center text-xs`}>
          {calculateDistanceStatus}
        </div>
      )
    },
    enableSorting: false,
  },
  {
    accessorKey: "Явсан км-ийн тооцооллын алдааны мэдээлэл",
    accessorFn: (p) => p.calculateDistanceFailedError,
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Явсан км-ийн тооцооллын алдааны мэдээлэл"
        className="justify-end"
      />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.calculateDistanceFailedError}</div>,
    enableSorting: false,
  },
  {
    id: "actions",
    cell: ({ row }) => {
      return (
        <div className="flex items-center justify-end gap-3">
          <SetTariffButton
            calculation={calculation!}
            item={row.original}
            onItemUpdated={onAddedOrRemoved}
          />
          <CalculateDistanceButton
            calculation={calculation!}
            item={row.original}
            onItemUpdated={onAddedOrRemoved}
          />
        </div>
      )
    },
  },
]
