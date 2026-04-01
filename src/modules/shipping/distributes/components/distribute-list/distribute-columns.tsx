import { DistributeRowActions } from "./distribute-row-actions"
import { DistributeResponse } from "./distribute-schema"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ProgressBar } from "@/components/progress-bar"
import { Switch } from "@/components/ui/switch"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

interface IProps {
  onChanged: () => void
}

const DistributeColumns = ({ onChanged }: IProps): ColumnDef<DistributeResponse>[] => [
  {
    accessorKey: "Түгээлтийн дугаар",
    accessorFn: (distribute) => distribute.number,
    header: ({ column }) => <DataTableColumnHeader title="Түгээлтийн дугаар" column={column} />,
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/distributes/${row.original.id}`} className="hover:text-info">
          {row.original.number}
        </Link>
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Огноо",
    accessorFn: (distribute) => distribute.date,
    header: ({ column }) => <DataTableColumnHeader title="Огноо" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original.date}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Тээврийн хэрэгсэл",
    accessorFn: (distribute) => distribute.transportNumber,
    header: ({ column }) => <DataTableColumnHeader title="Тээврийн хэрэгсэл" column={column} />,
    cell: ({ row }) => (
      <div>
        {row.original.transportNumber} - {row.original.transportModel}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Жолооч",
    accessorFn: (distribute) => distribute.transportDriver,
    header: ({ column }) => <DataTableColumnHeader title="Жолооч" column={column} />,
    cell: ({ row }) => <div>{row.original.transportDriver}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Түгээгч",
    accessorFn: (distribute) => distribute.distributorName,
    header: ({ column }) => <DataTableColumnHeader title="Түгээгч" column={column} />,
    cell: ({ row }) => <div>{row.original.distributorName}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Пакежийн тоо",
    accessorFn: (distribute) => distribute.packageCount,
    header: ({ column }) => (
      <DataTableColumnHeader title="Пакежийн тоо" column={column} className="justify-end" />
    ),
    cell: ({ row }) => <div className="mr-4 text-right">{row.original.packageCount.toLocaleString()}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Ачилтын тоо",
    accessorFn: (distribute) => distribute.shipmentCount,
    header: ({ column }) => (
      <DataTableColumnHeader title="Ачилтын тоо" column={column} className="justify-end" />
    ),
    cell: ({ row }) => <div className="mr-4 text-right">{row.original.shipmentCount.toLocaleString()}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Хүргэлтийн тоо",
    accessorFn: (distribute) => distribute.deliveryCount,
    header: ({ column }) => (
      <DataTableColumnHeader title="Хүргэлтийн тоо" column={column} className="justify-end" />
    ),
    cell: ({ row }) => <div className="mr-4 text-right">{row.original.deliveryCount.toLocaleString()}</div>,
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
    accessorKey: "Нийт буцаасан тоо хэмжээ",
    accessorFn: (order) => order.totalReturnQuantity,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт буцаасан тоо хэмжээ" className="justify-end" />
    ),
    cell: ({ row }) => (
      <div className="px-4 text-right">{row.original.totalReturnQuantity.toLocaleString()}</div>
    ),
    enableSorting: false,
  },

  {
    accessorKey: "Тээврийн хэрэгслийн даац (тн)",
    accessorFn: (distribute) => distribute.transportTonnage,
    header: ({ column }) => (
      <DataTableColumnHeader
        title="Тээврийн хэрэгслийн даац (тн)"
        column={column}
        className="justify-end"
      />
    ),
    cell: ({ row }) => (
      <div className="mr-4 text-right">{row.original.transportTonnage.toLocaleString()}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Тээврийн хэрэгслийн эзлэхүүн (м3)",
    accessorFn: (distribute) => distribute.transportVolume,
    header: ({ column }) => (
      <DataTableColumnHeader
        title="Тээврийн хэрэгслийн эзлэхүүн (м3)"
        column={column}
        className="justify-end"
      />
    ),
    cell: ({ row }) => (
      <div className="mr-4 text-right">{row.original.transportVolume.toLocaleString()}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Нийт жин (тн)",
    accessorFn: (distribute) => distribute.totalTonnage,
    header: ({ column }) => (
      <DataTableColumnHeader title="Нийт жин (тн)" column={column} className="justify-end" />
    ),
    cell: ({ row }) => <div className="mr-4 text-right">{row.original.totalTonnage.toLocaleString()}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нийт эзлэхүүн (м3)",
    accessorFn: (distribute) => distribute.totalVolume,
    header: ({ column }) => (
      <DataTableColumnHeader title="Нийт эзлэхүүн (м3)" column={column} className="justify-end" />
    ),
    cell: ({ row }) => <div className="mr-4 text-right">{row.original.totalVolume.toLocaleString()}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нийт бодит жин (тн)",
    accessorFn: (value) => value.totalRealTonnage,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт бодит жин (тн)" className="justify-end" />
    ),
    cell: ({ row }) => (
      <div className="px-4 text-right">{row.original.totalRealTonnage?.toLocaleString()}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Нийт бодит эзлэхүүн (м3)",
    accessorFn: (value) => value.totalRealVolume,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт бодит эзлэхүүн (м3)" className="justify-end" />
    ),
    cell: ({ row }) => (
      <div className="px-4 text-right">{row.original.totalRealVolume?.toLocaleString()}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Даац",
    accessorFn: (distribute) => distribute.totalTonnage,
    header: ({ column }) => <DataTableColumnHeader title="Даац" column={column} />,
    cell: ({ row }) => (
      <ProgressBar
        value={
          row.original.transportTonnage == 0
            ? 0
            : (row.original.totalTonnage * 100) / row.original.transportTonnage
        }
        className="min-w-[100px]"
      />
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Эзлэхүүн",
    accessorFn: (distribute) => distribute.totalVolume,
    header: ({ column }) => <DataTableColumnHeader title="Эзлэхүүн" column={column} />,
    cell: ({ row }) => (
      <ProgressBar
        value={
          row.original.transportVolume == 0
            ? 0
            : (row.original.totalVolume * 100) / row.original.transportVolume
        }
        className="min-w-[100px]"
      />
    ),
    enableSorting: false,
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
        className="min-w-[100px]"
      />
    ),
    enableSorting: false,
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
        className="min-w-[100px]"
      />
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Туслахтай эсэх",
    accessorFn: (order) => order.hasSupportStaff,
    header: "Туслахтай эсэх",
    cell: ({ row }) => <Switch id={row.original.id} checked={row.original.hasSupportStaff} />,
  },
  {
    accessorKey: "Туслахын тоо",
    accessorFn: (order) => order.supportStaffCount,
    header: "Туслахын тоо",
    cell: ({ row }) => <div className="px-4 text-center">{row.original.supportStaffCount}</div>,
  },
  {
    accessorKey: "Төлөв",
    accessorFn: (distribute) => distribute.status.id,
    header: ({ column }) => <DataTableColumnHeader title="Төлөв" column={column} />,
    cell: ({ row }) => <div>{row.original.status.description}</div>,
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
    id: "actions",
    cell: ({ row }) => <DistributeRowActions distribute={row.original} onChanged={onChanged} />,
  },
]

export default DistributeColumns
