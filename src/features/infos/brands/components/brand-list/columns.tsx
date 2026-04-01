import { BrandListResponse } from "../../types/brand-list-response"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { Switch } from "@/components/ui/switch"
import { ColumnDef } from "@tanstack/react-table"
import React from "react"

interface IProps {
  onChanged: () => void
}

const BrandColumns = ({ onChanged }: IProps): ColumnDef<BrandListResponse>[] => [
  {
    accessorKey: "Код",
    accessorFn: (brand) => brand.code,
    header: ({ column }) => <DataTableColumnHeader title="Код" column={column} />,
    cell: ({ row }) => <div className="font-semibold">{row.original.code}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нэр",
    accessorFn: (brand) => brand.name,
    header: ({ column }) => <DataTableColumnHeader title="Нэр" column={column} />,
    cell: ({ row }) => <div className="font-normal text-gray-500">{row.original.name}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Идэхтэй эсэх",
    accessorFn: (brand) => brand.isActive,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Идэхтэй эсэх" />,
    cell: ({ row }) => <Switch className="cursor-text" checked={row.original.isActive} />,
    enableSorting: false,
  },

  {
    accessorKey: "Үүсгэсэн хэрэглэгч",
    accessorFn: (brand) => brand.createdBy,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.createdBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн огноо",
    accessorFn: (brand) => brand.createdOn,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.createdOn}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан хэрэглэгч",
    accessorFn: (brand) => brand.modifiedBy,
    header: ({ column }) => <DataTableColumnHeader title="Зассан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан огноо",
    accessorFn: (brand) => brand.modifiedOn,
    header: ({ column }) => <DataTableColumnHeader title="Зассан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedOn}</div>,
    enableSorting: false,
  },
  {
    id: "actions",
    cell: ({ row }) => <RowActions brand={row.original} onChanged={onChanged} />,
  },
]

export default BrandColumns
