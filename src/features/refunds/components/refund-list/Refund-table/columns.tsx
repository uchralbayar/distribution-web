"use client"

import DeleteRefundButton from "../DeleteRefundButton"
import EditRefundButton from "../EditRefundButton"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { IRefundSummaryResponse } from "@/features/refunds/types/Responses/RefundSummaryResponse"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

interface IProps {
  onRefundChanged: () => void
}

export const Columns = ({ onRefundChanged }: IProps): ColumnDef<IRefundSummaryResponse>[] => {
  const columns: ColumnDef<IRefundSummaryResponse>[] = [
    {
      accessorKey: "Буцаалтын дугаар",
      accessorFn: (or) => or.number.toString(),
      header: () => <div className="text-center">Буцаалтын дугаар</div>,
      cell: ({ row }) => (
        <div className="text-center font-semibold">
          <Link href={`/refunds/${row.original.id}`} className="hover:text-info">
            {row.original.number}
          </Link>
        </div>
      ),
      // size: 110,
    },
    {
      accessorKey: "Огноо",
      accessorFn: (or) => or.date.value,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Огноо" className="justify-center" />
      ),
      cell: ({ row }) => <div className="text-center">{row.original.date.value}</div>,
      // size: 110,
    },
    {
      accessorKey: "Харилцагчийн нэр",
      accessorFn: (or) => or.name,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Харилцагчийн нэр" className="justify-center" />
      ),
      cell: ({ row }) => <div className="text-center">{row.original.name}</div>,
      // size: 100,
    },
    {
      accessorKey: "Дэлгэрэнгүй хаяг",
      accessorFn: (or) => or.address,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Дэлгэрэнгүй хаяг" className="justify-center" />
      ),
      cell: ({ row }) => <div className="text-center text-xs">{row.original.address}</div>,
      filterFn: (row, id, value) => {
        return value.includes(row.getValue(id))
      },
      size: 130,
    },
    {
      accessorKey: "Утас",
      accessorFn: (or) => or.phones.toString(),
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Утас" className="justify-center" />
      ),
      cell: ({ row }) => <div className="text-center">{row.original.phones.toString()}</div>,
      filterFn: (row, id, value) => {
        return value.includes(row.getValue(id))
      },
      // size: 120,
    },
    {
      accessorKey: "Тэмдэглэл",
      accessorFn: (or) => or.note,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Тэмдэглэл" />,
      cell: ({ row }) => <div className="text-xs italic">{row.original.note}</div>,
      size: 200,
    },
    {
      accessorKey: "Үүсгэсэн хэрэглэгч",
      accessorFn: (or) => or.createdBy,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Үүсгэсэн хэрэглэгч" className="justify-center" />
      ),
      cell: ({ row }) => <div className="text-center">{row.original.createdBy}</div>,
      // size: 120,
    },
    {
      accessorKey: "Үүсгэсэн огноо",
      accessorFn: (or) => or.createdAt,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Үүсгэсэн огноо" className="justify-center" />
      ),
      cell: ({ row }) => <div className="text-center">{row.original.createdAt}</div>,
      // size: 120,
    },
    {
      id: "actions",
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <EditRefundButton refund={row.original} onRefundUpdated={onRefundChanged} />
          <DeleteRefundButton refund={row.original} onRefundDeleted={onRefundChanged} />
        </div>
      ),
      // size: 50,
    },
  ]

  return columns
}
