import { ShipmentResponse } from "./shipment-schema"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ProgressBar } from "@/components/progress-bar"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

const ShipmentColumns = (): ColumnDef<ShipmentResponse>[] => [
  {
    accessorKey: "Ачилтын дугаар",
    accessorFn: (value) => value.number,
    header: () => "Ачилтын дугаар",
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/shipments/${row.original.id}`} className="hover:text-info">
          {row.original.number}
        </Link>
      </div>
    ),
  },
  {
    accessorKey: "Огноо",
    accessorFn: (value) => value.date,
    header: ({ column }) => <DataTableColumnHeader title="Огноо" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original.date}</div>,
  },
  {
    accessorKey: "Байршил",
    accessorFn: (value) => value.storageName,
    header: ({ column }) => <DataTableColumnHeader title="Байршил" column={column} />,
    cell: ({ row }) => <div>{`${row.original.storageCode} - ${row.original.storageName}`}</div>,
  },
  {
    accessorKey: "Түгээлтийн дугаар",
    accessorFn: (value) => value.distributeNumber,
    header: () => "Түгээлтийн дугаар",
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/distributes/${row.original.distributeId}`} className="hover:text-info">
          {row.original.distributeNumber}
        </Link>
      </div>
    ),
  },
  {
    accessorKey: "Пакежийн тоо",
    accessorFn: (value) => value.packageCount,
    header: () => <div className="w-20 text-right">Пакежийн тоо</div>,
    cell: ({ row }) => <div className="w-20 text-right">{row.original.packageCount.toLocaleString()}</div>,
  },
  {
    accessorKey: "Тээврийн хэрэгслийн даац (тн)",
    accessorFn: (distribute) => distribute.transportTonnage,
    header: () => "Тээврийн хэрэгслийн даац (тн)",
    cell: ({ row }) => (
      <div className="mr-4 text-right">{row.original.transportTonnage.toLocaleString()}</div>
    ),
  },
  {
    accessorKey: "Тээврийн хэрэгслийн эзлэхүүн (м3)",
    accessorFn: (distribute) => distribute.transportVolume,
    header: () => "Тээврийн хэрэгслийн эзлэхүүн (м3)",
    cell: ({ row }) => (
      <div className="mr-4 text-right">{row.original.transportVolume.toLocaleString()}</div>
    ),
  },
  {
    accessorKey: "Нийт жин (кг)",
    accessorFn: (value) => value.totalWeight,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт жин (кг)" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.totalWeight?.toLocaleString()}</div>,
  },
  {
    accessorKey: "Нийт эзлэхүүн (м3)",
    accessorFn: (value) => value.totalVolume,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт эзлэхүүн (м3)" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.totalVolume?.toLocaleString()}</div>,
  },
  {
    accessorKey: "Нийт бодит даац (тн)",
    accessorFn: (value) => value.totalRealTonnage,
    header: () => <div className="w-20 text-right">Нийт бодит даац (тн)</div>,
    cell: ({ row }) => (
      <div className="w-20 text-right">{row.original.totalRealTonnage?.toLocaleString()}</div>
    ),
  },
  {
    accessorKey: "Нийт бодит эзлэхүүн (м3)",
    accessorFn: (value) => value.totalRealVolume,
    header: () => <div className="w-28 text-right align-middle">Нийт бодит эзлэхүүн (м3)</div>,
    cell: ({ row }) => (
      <div className="w-28 text-right">{row.original.totalRealVolume?.toLocaleString()}</div>
    ),
  },
  {
    accessorKey: "Бодит даац",
    accessorFn: (distribute) => distribute.totalRealTonnage,
    header: ({ column }) => <DataTableColumnHeader title="Бодит даац" column={column} />,
    cell: ({ row }) => (
      <ProgressBar
        value={
          row.original.transportTonnage == 0
            ? 0
            : (row.original.totalRealTonnage * 100) / row.original.transportTonnage
        }
        className="min-w-[200px]"
      />
    ),
  },
  {
    accessorKey: "Бодит эзлэхүүн",
    accessorFn: (distribute) => distribute.totalRealVolume,
    header: ({ column }) => <DataTableColumnHeader title="Бодит эзлэхүүн" column={column} />,
    cell: ({ row }) => (
      <ProgressBar
        value={
          row.original.transportVolume == 0
            ? 0
            : (row.original.totalRealVolume * 100) / row.original.transportVolume
        }
        className="min-w-[200px]"
      />
    ),
  },
  {
    accessorKey: "Төлөв",
    accessorFn: (value) => value.status.description,
    header: ({ column }) => <DataTableColumnHeader title="Төлөв" column={column} />,
    cell: ({ row }) => <div>{row.original.status.description}</div>,
  },
  {
    accessorKey: "Үүсгэсэн хэрэглэгч",
    accessorFn: (value) => value.createdBy,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.createdBy}</div>,
  },
  {
    accessorKey: "Үүсгэсэн огноо",
    accessorFn: (value) => value.createdOn,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.createdOn}</div>,
  },
  {
    accessorKey: "Зассан хэрэглэгч",
    accessorFn: (value) => value.modifiedBy,
    header: ({ column }) => <DataTableColumnHeader title="Зассан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedBy}</div>,
  },
  {
    accessorKey: "Зассан огноо",
    accessorFn: (value) => value.modifiedOn,
    header: ({ column }) => <DataTableColumnHeader title="Зассан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedOn}</div>,
  },
]

export default ShipmentColumns
