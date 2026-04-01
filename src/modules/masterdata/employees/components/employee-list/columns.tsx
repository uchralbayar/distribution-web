import { EmployeeSummaryResponse } from "../../types/EmployeeSummaryResponse"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { Badge } from "@/components/ui/badge"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

interface IProps {
  onChanged: () => void
}

export const columns = ({ onChanged }: IProps): ColumnDef<EmployeeSummaryResponse>[] => [
  {
    accessorKey: "Код",
    accessorFn: (employee) => employee.code,
    header: ({ column }) => <DataTableColumnHeader title="Код" column={column} />,
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/infos/employees/${row.original.id}`} className="hover:text-info">
          {row.original.code}
        </Link>
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Нэр",
    accessorFn: (employee) => employee.firstName,
    header: ({ column }) => <DataTableColumnHeader title="Нэр" column={column} />,
    cell: ({ row }) => <div>{row.original.firstName}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Овог",
    accessorFn: (employee) => employee.lastName,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Овог" />,
    cell: ({ row }) => <div>{row.original.lastName}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Утас",
    accessorFn: (employee) => employee.phones,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Утас" className="max-w-[70px]" />,
    cell: ({ row }) => (
      <div className="flex flex-col">
        {row.original.phones.map((phone, idx) => (
          <span key={idx} className="max-w-[70px] truncate">
            {phone}
          </span>
        ))}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Салбар",
    accessorFn: (employee) => employee.divisionId,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Салбар" />,
    cell: ({ row }) => <div>{row.original.divisionName}</div>,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
    enableSorting: false,
  },
  {
    accessorKey: "Харилцагч",
    accessorFn: (employee) => employee.customerName,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Харилцагч" />,
    cell: ({ row }) => <div>{row.original.customerName}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Төрөл",
    accessorFn: (employee) => employee.types,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Төрөл" />,
    cell: ({ row }) => (
      <div className="max-w-[200px]">
        {row.original.types.map((type) => (
          <Badge variant={"outline"} key={type.id}>
            {type.description}
          </Badge>
        ))}
      </div>
    ),
    filterFn: (row, id, value) => {
      var result = false
      ;(row.getValue(id) as string[]).forEach((type) => {
        if (value.includes(type)) {
          result = true
        }
      })
      return result
    },
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн хэрэглэгч",
    accessorFn: (employee) => employee.createdBy,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.createdBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн огноо",
    accessorFn: (employee) => employee.createdOn,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.createdOn}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан хэрэглэгч",
    accessorFn: (employee) => employee.modifiedBy,
    header: ({ column }) => <DataTableColumnHeader title="Зассан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан огноо",
    accessorFn: (employee) => employee.modifiedOn,
    header: ({ column }) => <DataTableColumnHeader title="Зассан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedOn}</div>,
    enableSorting: false,
  },
  {
    id: "isDeleted",
    accessorFn: (employee) => employee.isDeleted,
    enableHiding: false,
  },
  {
    accessorKey: "Устгасан хэрэглэгч",
    accessorFn: (employee) => employee.deletedBy,
    header: ({ column }) => <DataTableColumnHeader title="Устгасан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.deletedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Устгасан огноо",
    accessorFn: (employee) => employee.deletedOn,
    header: ({ column }) => <DataTableColumnHeader title="Устгасан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.deletedOn}</div>,
    enableSorting: false,
  },
  {
    id: "actions",
    cell: ({ row }) => (
      <div className="flex justify-end">
        <RowActions employee={row.original} onChanged={onChanged} />
      </div>
    ),
  },
]
