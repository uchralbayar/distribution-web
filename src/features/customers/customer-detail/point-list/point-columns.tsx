import { PointResponse } from "./point-schema"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import { Edit } from "lucide-react"
import Link from "next/link"
import React from "react"

interface IProps {
  customerId: string
}

export const PointColumns = ({ customerId }: IProps): ColumnDef<PointResponse>[] => {
  const columns: ColumnDef<PointResponse>[] = [
    {
      accessorKey: "Нэр",
      accessorFn: (product) => product.name!,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Нэр" />,
      cell: ({ row }) => <div>{row.original.name}</div>,
      enableSorting: false,
    },
    {
      accessorKey: "Дэлгэрэнгүй",
      accessorFn: (product) => product.addressDescription!,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Дэлгэрэнгүй" />,
      cell: ({ row }) => <div>{row.original.addressDescription}</div>,
      enableSorting: false,
    },
    {
      accessorKey: "Бүсчлэл",
      accessorFn: (product) => product.regionName,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Бүсчлэл" />,
      cell: ({ row }) => {
        return <>{row.original.regionName}</>
      },
      enableSorting: false,
    },
    {
      id: "actions",
      cell: ({ row }) => {
        return (
          <div className="flex items-center justify-end gap-3">
            <Link href={`/infos/customers/${customerId}/points/${row.original.id}`}>
              <Edit className="h-4 w-4 cursor-pointer hover:text-warning" />
            </Link>
          </div>
        )
      },
    },
  ]

  return columns
}
