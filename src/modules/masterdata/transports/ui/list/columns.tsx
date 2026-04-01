import { TransportSummaryResponse } from "../../data/contracts/TransportSummaryResponse"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import React from "react"

export const TransportColumns: ColumnDef<TransportSummaryResponse>[] = [
  {
    accessorKey: "Дугаар",
    accessorFn: (region) => region.number,
    header: ({ column }) => <DataTableColumnHeader title="Дугаар" column={column} />,
    cell: ({ row }) => <div>{row.original.number}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Загвар",
    accessorFn: (region) => region.modelName,
    header: ({ column }) => <DataTableColumnHeader title="Загвар" column={column} />,
    cell: ({ row }) => <div>{row.original.modelName}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Жолооч",
    accessorFn: (entity) => entity.driverId,
    header: ({ column }) => <DataTableColumnHeader title="Жолооч" column={column} />,
    cell: ({ row }) => <div>{`${row.original.driverCode} - ${row.original.driverName}`}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Салбар",
    accessorFn: (entity) => entity.divisionId,
    header: ({ column }) => <DataTableColumnHeader title="Салбар" column={column} />,
    cell: ({ row }) => <div>{`${row.original.divisionCode} - ${row.original.divisionName}`}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Даац (тн)",
    accessorFn: (region) => region.tonnage,
    header: ({ column }) => <DataTableColumnHeader title="Даац (тн)" column={column} />,
    cell: ({ row }) => <div className="text-right">{row.original.tonnage.toLocaleString()}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Эзэлхүүн (м3)",
    accessorFn: (region) => region.volume,
    header: ({ column }) => <DataTableColumnHeader title="Эзэлхүүн (м3)" column={column} />,
    cell: ({ row }) => <div className="text-right">{row.original.volume.toLocaleString()}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн хэрэглэгч",
    accessorFn: (region) => region.createdBy,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.createdBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн огноо",
    accessorFn: (region) => region.createdOn,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.createdOn}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан хэрэглэгч",
    accessorFn: (region) => region.modifiedBy,
    header: ({ column }) => <DataTableColumnHeader title="Зассан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан огноо",
    accessorFn: (region) => region.modifiedOn,
    header: ({ column }) => <DataTableColumnHeader title="Зассан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedOn}</div>,
    enableSorting: false,
  },
  {
    id: "isDeleted",
    accessorFn: (region) => region.isDeleted,
    enableHiding: false,
  },
  {
    accessorKey: "Устгасан хэрэглэгч",
    accessorFn: (region) => region.deletedBy,
    header: ({ column }) => <DataTableColumnHeader title="Устгасан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.deletedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Устгасан огноо",
    accessorFn: (region) => region.deletedOn,
    header: ({ column }) => <DataTableColumnHeader title="Устгасан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.deletedOn}</div>,
    enableSorting: false,
  },
  {
    id: "actions",
    cell: ({ row }) => (
      <div className="flex justify-end">
        <RowActions entity={row.original} />
      </div>
    ),
    maxSize: 20,
  },
]
