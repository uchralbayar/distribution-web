import { DivisionSummaryResponse } from "../../data/contracts/DivisionSummaryResponse"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

export const DivisionColumns: ColumnDef<DivisionSummaryResponse>[] = [
  {
    accessorKey: "Код",
    accessorFn: (entity) => entity.code,
    header: ({ column }) => <DataTableColumnHeader title="Код" column={column} />,
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/infos/divisions/${row.original.id}`} className="hover:text-info">
          {row.original.code}
        </Link>
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Нэр",
    accessorFn: (entity) => entity.name,
    header: ({ column }) => <DataTableColumnHeader title="Нэр" column={column} />,
    cell: ({ row }) => <div>{row.original.name}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Компани",
    accessorFn: (entity) => entity.companyId,
    header: ({ column }) => <DataTableColumnHeader title="Компани" column={column} />,
    cell: ({ row }) => <div>{`${row.original.companyCode} - ${row.original.companyName}`}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Харилцагч",
    accessorFn: (entity) => entity.customerId,
    header: ({ column }) => <DataTableColumnHeader title="Харилцагч" column={column} />,
    cell: ({ row }) => (
      <div>{`${row.original.customerCode ?? ""} - ${row.original.customerName ?? ""}`}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Агуулах",
    accessorFn: (entity) => entity.warehouseId,
    header: ({ column }) => <DataTableColumnHeader title="Агуулах" column={column} />,
    cell: ({ row }) => (
      <div>{`${row.original.warehouseCode ?? ""} - ${row.original.warehouseName ?? ""}`}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "НК эсэх",
    accessorFn: (entity) => entity.isTrading,
    header: ({ column }) => <DataTableColumnHeader title="НК эсэх" column={column} />,
    cell: ({ row }) => <div>{row.original.isTrading ? "Тийм" : "Үгүй"}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нөөц талбар 1",
    accessorFn: (entity) => entity.resource1,
    header: ({ column }) => <DataTableColumnHeader title="Нөөц талбар 1" column={column} />,
    cell: ({ row }) => <div>{row.original.resource1}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нөөц талбар 2",
    accessorFn: (entity) => entity.resource2,
    header: ({ column }) => <DataTableColumnHeader title="Нөөц талбар 2" column={column} />,
    cell: ({ row }) => <div>{row.original.resource2}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нөөц талбар 3",
    accessorFn: (entity) => entity.resource3,
    header: ({ column }) => <DataTableColumnHeader title="Нөөц талбар 3" column={column} />,
    cell: ({ row }) => <div>{row.original.resource3}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн хэрэглэгч",
    accessorFn: (entity) => entity.createdBy,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.createdBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн огноо",
    accessorFn: (entity) => entity.createdOn,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.createdOn}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан хэрэглэгч",
    accessorFn: (entity) => entity.modifiedBy,
    header: ({ column }) => <DataTableColumnHeader title="Зассан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан огноо",
    accessorFn: (entity) => entity.modifiedOn,
    header: ({ column }) => <DataTableColumnHeader title="Зассан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedOn}</div>,
    enableSorting: false,
  },
  {
    id: "isDeleted",
    accessorFn: (entity) => entity.isDeleted,
    enableHiding: false,
  },
  {
    accessorKey: "Устгасан хэрэглэгч",
    accessorFn: (entity) => entity.deletedBy,
    header: ({ column }) => <DataTableColumnHeader title="Устгасан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.deletedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Устгасан огноо",
    accessorFn: (entity) => entity.deletedOn,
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
