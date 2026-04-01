import { CustomerSummaryResponse } from "../../types/CustomerSummaryResponse"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

export const columns = (): ColumnDef<CustomerSummaryResponse>[] => [
  {
    accessorKey: "Код",
    accessorFn: (customer) => customer.code,
    header: ({ column }) => <DataTableColumnHeader title="Код" column={column} />,
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/infos/customers/${row.original.id}`} className="hover:text-info">
          {row.original.code}
        </Link>
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Нэр",
    accessorFn: (customer) => customer.name,
    header: ({ column }) => <DataTableColumnHeader title="Нэр" column={column} />,
    cell: ({ row }) => <div className="font-normal text-gray-500">{row.original.name}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Овог",
    accessorFn: (customer) => customer.parentName,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Овог" />,
    cell: ({ row }) => <div className="font-normal text-gray-500">{row.original.parentName}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Бүлэг",
    accessorFn: (customer) => customer.groupName,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Бүлэг" />,
    cell: ({ row }) => <div className="font-normal text-gray-500">{row.original.groupName}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Регистрийн дугаар",
    accessorFn: (customer) => customer.registryNumber,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Регистрийн дугаар" />,
    cell: ({ row }) => (
      <div className="max-w-[140px] truncate font-normal text-gray-500">{row.original.registryNumber}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Утас",
    accessorFn: (customer) => customer.phones,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Утас" className="max-w-[70px]" />,
    cell: ({ row }) => (
      <div className="max-w-[70px] truncate font-normal text-gray-500">
        {row.original.phones.join(", ")}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Хаяг",
    accessorFn: (location) => location.addressDescription,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Хаяг" />,
    cell: ({ row }) => <div className="font-normal text-gray-500">{row.original.addressDescription}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Бүсчлэл",
    accessorFn: (location) => location.regionName,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Бүсчлэл" className="max-w-[70px]" />
    ),
    cell: ({ row }) => <div className="font-normal text-gray-500">{row.original.regionName}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Уртраг",
    accessorFn: (location) => location.longitude,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Уртраг" />,
    cell: ({ row }) => <div className="font-normal text-gray-500">{row.original.longitude}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Өргөрөг",
    accessorFn: (location) => location.latitude,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Өргөрөг" />,
    cell: ({ row }) => <div className="font-normal text-gray-500">{row.original.latitude}</div>,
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
        <RowActions customer={row.original} />
      </div>
    ),
  },
]
