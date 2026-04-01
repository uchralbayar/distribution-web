import { EmployeeListResponse } from "../../types/employee-list-response"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { Badge } from "@/components/ui/badge"
import { ColumnDef } from "@tanstack/react-table"
import { Tag } from "antd"
import Link from "next/link"
import React from "react"

interface IProps {
  onDataChanged: () => void
}

const EmployeeColumns = ({ onDataChanged }: IProps): ColumnDef<EmployeeListResponse>[] => [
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
    cell: ({ row }) => <div className="font-normal text-gray-500">{row.original.firstName}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Овог",
    accessorFn: (employee) => employee.lastName,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Овог" />,
    cell: ({ row }) => <div className="font-normal text-gray-500">{row.original.lastName}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Утас",
    accessorFn: (employee) => employee.phones,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Утас" className="max-w-[70px]" />,
    cell: ({ row }) => (
      <div className="max-w-[70px] truncate text-right">{row.original.phones.join(", ")}</div>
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
    accessorKey: "Устгасан эсэх",
    accessorFn: (employee) => employee.isDeleted,
    header: ({ column }) => <DataTableColumnHeader title="Устгасан эсэх" column={column} />,
    cell: ({ row }) => {
      const statusColor = (isActive: boolean) => {
        return isActive
          ? "text-green-600 border-green-600 bg-green-100 dark:text-green-400 dark:border-green-400 dark:bg-green-900"
          : "text-gray-600 border-gray-600 bg-gray-100 dark:text-gray-400 dark:border-gray-400 dark:bg-gray-900"
      }
      return (
        <div className="flex items-center whitespace-nowrap">
          <div
            className={` ${statusColor(
              row.original.isDeleted
            )} w-18 rounded border p-1 text-center text-xs`}
          >
            {row.original.isDeleted ? "Устгагдсан" : "Хэвийн"}
          </div>
        </div>
      )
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
    id: "actions",
    cell: ({ row }) => <RowActions employee={row.original} onChanged={onDataChanged} />,
  },
]

export default EmployeeColumns
