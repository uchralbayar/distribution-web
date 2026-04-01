import { PointListResponse } from "../../types/point-list-response"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import React from "react"

interface IProps {
  onDataChanged: () => void
}

const PointColumns = ({ onDataChanged }: IProps): ColumnDef<PointListResponse>[] => [
  {
    accessorKey: "Код",
    accessorFn: (point) => point.code,
    header: ({ column }) => <DataTableColumnHeader title="Код" column={column} />,
    cell: ({ row }) => <div>{row.original.code}</div>,
  },
  {
    accessorKey: "Нэр",
    accessorFn: (point) => point.name,
    header: ({ column }) => <DataTableColumnHeader title="Нэр" column={column} />,
    cell: ({ row }) => <div>{row.original.name}</div>,
  },
  {
    accessorKey: "Харилцагч",
    accessorFn: (point) => point.customerName,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Харилцагч" />,
    cell: ({ row }) => (
      <div>
        {row.original.customerCode} - {row.original.customerName}
      </div>
    ),
  },
  {
    accessorKey: "Хаяг",
    accessorFn: (point) => point.addressDescription,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Хаяг" />,
    cell: ({ row }) => <div>{row.original.addressDescription}</div>,
  },
  {
    accessorKey: "Бүсчлэл",
    accessorFn: (point) => point.regionName,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Бүсчлэл" className="max-w-[70px]" />
    ),
    cell: ({ row }) => <div>{row.original.regionName}</div>,
  },
  {
    accessorKey: "Уртраг",
    accessorFn: (point) => point.longitude,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Уртраг" />,
    cell: ({ row }) => <div>{row.original.longitude}</div>,
  },
  {
    accessorKey: "Өргөрөг",
    accessorFn: (point) => point.latitude,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Өргөрөг" />,
    cell: ({ row }) => <div>{row.original.latitude}</div>,
  },
  {
    accessorKey: "Үүсгэсэн хэрэглэгч",
    accessorFn: (point) => point.createdBy,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.createdBy}</div>,
  },
  {
    accessorKey: "Үүсгэсэн огноо",
    accessorFn: (point) => point.createdOn,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.createdOn}</div>,
  },
  {
    accessorKey: "Зассан хэрэглэгч",
    accessorFn: (point) => point.modifiedBy,
    header: ({ column }) => <DataTableColumnHeader title="Зассан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedBy}</div>,
  },
  {
    accessorKey: "Зассан огноо",
    accessorFn: (point) => point.modifiedOn,
    header: ({ column }) => <DataTableColumnHeader title="Зассан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedOn}</div>,
  },
  {
    id: "actions",
    cell: ({ row }) => <RowActions point={row.original} onChanged={onDataChanged} />,
  },
]

export default PointColumns
