import { LocationListResponse } from "../../types/location-list-response"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

interface IProps {
  onDataChanged: () => void
}

const LocationColumns = ({ onDataChanged }: IProps): ColumnDef<LocationListResponse>[] => [
  {
    accessorKey: "Код",
    accessorFn: (location) => location.objectCode,
    header: ({ column }) => <DataTableColumnHeader title="Код" column={column} />,
    cell: ({ row }) =>
      row.original.objectType === 0 ? (
        <div className="font-semibold">
          <Link href={`/infos/customers/${row.original.objectId}`} className="hover:text-info">
            {row.original.objectCode}
          </Link>
        </div>
      ) : (
        <div className="font-semibold">{row.original.objectCode}</div>
      ),
  },
  {
    accessorKey: "Нэр",
    accessorFn: (location) => location.objectName,
    header: ({ column }) => <DataTableColumnHeader title="Нэр" column={column} />,
    cell: ({ row }) => <div>{row.original.objectName}</div>,
  },
  {
    accessorKey: "Төрөл",
    accessorFn: (location) => location.objectType,
    header: ({ column }) => <DataTableColumnHeader title="Төрөл" column={column} />,
    cell: ({ row }) => <div>{row.original.objectType == 0 ? "Харилцагч" : "Харилцагчийн байршил"}</div>,
  },
  {
    accessorKey: "Хаяг",
    accessorFn: (location) => location.addressDescription,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Хаяг" />,
    cell: ({ row }) => <div>{row.original.addressDescription}</div>,
  },
  {
    accessorKey: "Бүсчлэл",
    accessorFn: (location) => location.regionName,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Бүсчлэл" className="max-w-[70px]" />
    ),
    cell: ({ row }) => <div>{row.original.regionName}</div>,
  },
  {
    accessorKey: "Уртраг",
    accessorFn: (location) => location.longitude,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Уртраг" />,
    cell: ({ row }) => <div>{row.original.longitude}</div>,
  },
  {
    accessorKey: "Өргөрөг",
    accessorFn: (location) => location.latitude,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Өргөрөг" />,
    cell: ({ row }) => <div>{row.original.latitude}</div>,
  },
  {
    accessorKey: "Төрөл",
    accessorFn: (location) => location.objectType,
    header: ({ column }) => <DataTableColumnHeader title="Төрөл" column={column} />,
    cell: ({ row }) => <div>{row.original.objectType == 0 ? "Харилцагч" : "Харилцагчийн байршил"}</div>,
  },
  {
    accessorKey: "Үүсгэсэн хэрэглэгч",
    accessorFn: (location) => location.createdBy,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.createdBy}</div>,
  },
  {
    accessorKey: "Үүсгэсэн огноо",
    accessorFn: (location) => location.createdOn,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.createdOn}</div>,
  },
  {
    accessorKey: "Зассан хэрэглэгч",
    accessorFn: (location) => location.modifiedBy,
    header: ({ column }) => <DataTableColumnHeader title="Зассан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedBy}</div>,
  },
  {
    accessorKey: "Зассан огноо",
    accessorFn: (location) => location.modifiedOn,
    header: ({ column }) => <DataTableColumnHeader title="Зассан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedOn}</div>,
  },
  {
    id: "actions",
    cell: ({ row }) => <RowActions location={row.original} onChanged={onDataChanged} />,
  },
]

export default LocationColumns
