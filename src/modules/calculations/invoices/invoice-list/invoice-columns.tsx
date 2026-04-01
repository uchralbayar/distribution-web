import { InvoiceResponse } from "./invoice-schema"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

interface IProps {
  onChanged: () => void
}

const InvoiceColumns = ({ onChanged }: IProps): ColumnDef<InvoiceResponse>[] => [
  {
    accessorKey: "Нэхэмжлэхийн дугаар",
    accessorFn: (invoice) => invoice.number,
    header: () => "Нэхэмжлэхийн дугаар",
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/invoices/${row.original.id}`} className="hover:text-info">
          {row.original.number}
        </Link>
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Огноо",
    accessorFn: (invoice) => invoice.date,
    header: ({ column }) => <DataTableColumnHeader title="Огноо" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original.date}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нэхэмжлэхийн утга",
    accessorFn: (invoice) => invoice.description,
    header: ({ column }) => <DataTableColumnHeader title="Нэхэмжлэхийн утга" column={column} />,
    cell: ({ row }) => <div>{row.original.description}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Харилцагчийн код",
    accessorFn: (invoice) => invoice.customerCode,
    header: ({ column }) => <DataTableColumnHeader title="Харилцагчийн код" column={column} />,
    cell: ({ row }) => <div>{row.original.customerCode}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Харилцагчийн нэр",
    accessorFn: (invoice) => invoice.customerName,
    header: ({ column }) => <DataTableColumnHeader title="Харилцагчийн нэр" column={column} />,
    cell: ({ row }) => <div>{row.original.customerName}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Тээврийн тооцооны дугаар",
    accessorFn: (invoice) => invoice.calculationNumber,
    header: () => "Тээврийн тооцооны дугаар",
    cell: ({ row }) => (
      <Link href={`/calculations/${row.original.calculationId}`} className="hover:text-info">
        {row.original.calculationNumber}
      </Link>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Нийт эзлэхүүн (м3)",
    accessorFn: (product) => product.totalVolume,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт эзлэхүүн (м3)" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.totalVolume.toLocaleString()}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нийт явсан км",
    accessorFn: (product) => product.totalDistance,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт явсан км" className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.totalDistance.toLocaleString()}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нийт дүн",
    accessorFn: (invoice) => invoice.totalAmount,
    header: ({ column }) => (
      <DataTableColumnHeader title="Нийт дүн" column={column} className="justify-end" />
    ),
    cell: ({ row }) => <div className="px-4 text-right">{row.original.totalAmount.toLocaleString()}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Буцаасан шалтгаан",
    accessorFn: (invoice) => invoice.returnReason,
    header: ({ column }) => <DataTableColumnHeader title="Буцаасан шалтгаан" column={column} />,
    cell: ({ row }) => <div>{row.original.returnReason}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Төлөв",
    accessorFn: (invoice) => invoice.status.id.toString(),
    header: ({ column }) => <DataTableColumnHeader column={column} title="Төлөв" />,
    cell: ({ row }) => (
      <div className="max-w-[140px] truncate text-center">{row.original.status.description}</div>
    ),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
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
    id: "actions",
    cell: ({ row }) => <RowActions row={row} onChanged={onChanged} />,
  },
]

export default InvoiceColumns
