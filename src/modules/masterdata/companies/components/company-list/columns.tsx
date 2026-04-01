import { CompanySummaryResponse } from "../../types/CompanySummaryResponse"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import React from "react"

export const columns = (): ColumnDef<CompanySummaryResponse>[] => [
  {
    accessorKey: "Код",
    accessorFn: (company) => company.code,
    header: ({ column }) => <DataTableColumnHeader title="Код" column={column} />,
    cell: ({ row }) => <div>{row.original.code}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нэр",
    accessorFn: (company) => company.name,
    header: ({ column }) => <DataTableColumnHeader title="Нэр" column={column} />,
    cell: ({ row }) => <div>{row.original.name}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн хэрэглэгч",
    accessorFn: (company) => company.createdBy,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.createdBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн огноо",
    accessorFn: (company) => company.createdOn,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.createdOn}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан хэрэглэгч",
    accessorFn: (company) => company.modifiedBy,
    header: ({ column }) => <DataTableColumnHeader title="Зассан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан огноо",
    accessorFn: (company) => company.modifiedOn,
    header: ({ column }) => <DataTableColumnHeader title="Зассан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedOn}</div>,
    enableSorting: false,
  },
  {
    id: "isDeleted",
    accessorFn: (company) => company.isDeleted,
    enableHiding: false,
  },
  {
    accessorKey: "Устгасан хэрэглэгч",
    accessorFn: (company) => company.deletedBy,
    header: ({ column }) => <DataTableColumnHeader title="Устгасан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.deletedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Устгасан огноо",
    accessorFn: (company) => company.deletedOn,
    header: ({ column }) => <DataTableColumnHeader title="Устгасан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.deletedOn}</div>,
    enableSorting: false,
  },
  {
    id: "actions",
    cell: ({ row }) => (
      <div className="flex justify-end">
        <RowActions company={row.original} />
      </div>
    ),
    maxSize: 20,
  },
]
