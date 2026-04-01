import { UserSummaryResponse } from "../../data/contracts/UserSummaryResponse"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ColumnDef } from "@tanstack/react-table"
import React from "react"

export const UserColumns: ColumnDef<UserSummaryResponse>[] = [
  {
    accessorKey: "Нэвтрэх нэр / имэйл",
    accessorFn: (entity) => entity.email,
    header: ({ column }) => <DataTableColumnHeader title="Нэвтрэх нэр / имэйл" column={column} />,
    cell: ({ row }) => (
      <div className="flex items-center whitespace-nowrap">
        <Avatar>
          <AvatarImage
            src={`${process.env.NEXT_PUBLIC_API_HOST}/${row.original.avatarUrl}`}
            alt="User image"
          />
          <AvatarFallback>{row.original.name.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="pl-3 md:pl-5">
          <div className="text-base font-semibold">{row.original.name}</div>
          <div className="font-normal text-gray-500">{row.original.email}</div>
        </div>
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Эрх",
    accessorFn: (entity) => entity.roles,
    header: ({ column }) => <DataTableColumnHeader title="Эрх" column={column} />,
    cell: ({ row }) => (
      <div className="max-w-[250px] space-x-1 space-y-1">
        {row.original.roles.map((role) => (
          <Badge key={role} variant="secondary" className="whitespace-nowrap rounded-sm px-1 font-normal">
            {role}
          </Badge>
        ))}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Ажилтан",
    accessorFn: (entity) => entity.employeeId,
    header: ({ column }) => <DataTableColumnHeader title="Ажилтан" column={column} />,
    cell: ({ row }) => (
      <div>{`${row.original.employeeCode ?? ""} - ${row.original.employeeName ?? ""}`}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Салбар",
    accessorFn: (entity) => entity.divisionId,
    header: ({ column }) => <DataTableColumnHeader title="Салбар" column={column} />,
    cell: ({ row }) => (
      <div>{`${row.original.divisionCode ?? ""} - ${row.original.divisionName ?? ""}`}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "OTP",
    accessorFn: (entity) => entity.otp,
    header: ({ column }) => <DataTableColumnHeader title="OTP" column={column} />,
    cell: ({ row }) => <div>{row.original.otp}</div>,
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
