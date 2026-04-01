import { BarcodeSummaryResponse } from "../../types/BarcodeSummaryResponse"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

interface IProps {
  onChanged: () => void
}

export const columns = ({ onChanged }: IProps): ColumnDef<BarcodeSummaryResponse>[] => [
  {
    accessorKey: "Баркод",
    accessorFn: (barcode) => barcode.id,
    header: ({ column }) => <DataTableColumnHeader title="Баркод" column={column} />,
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/infos/barcodes/${row.original.id}`} className="hover:text-info">
          {row.original.id}
        </Link>
      </div>
    ),
  },
  {
    accessorKey: "Нэр",
    accessorFn: (barcode) => barcode.name,
    header: ({ column }) => <DataTableColumnHeader title="Нэр" column={column} />,
    cell: ({ row }) => <div>{row.original.name}</div>,
  },
  {
    accessorKey: "Барааны код",
    accessorFn: (barcode) => barcode.productSku,
    header: ({ column }) => <DataTableColumnHeader title="Барааны код" column={column} />,
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/infos/products/${row.original.productId}`} className="hover:text-info">
          {row.original.productSku}
        </Link>
      </div>
    ),
  },
  {
    accessorKey: "Барааны нэр",
    accessorFn: (barcode) => barcode.productName,
    header: ({ column }) => <DataTableColumnHeader title="Барааны нэр" column={column} />,
    cell: ({ row }) => <div>{row.original.productName}</div>,
  },
  {
    accessorKey: "Тоо хэмжээ",
    accessorFn: (barcode) => barcode.quantity,
    header: ({ column }) => <DataTableColumnHeader title="Тоо хэмжээ" column={column} />,
    cell: ({ row }) => <div className="text-center">{row.original.quantity}</div>,
  },
  {
    accessorKey: "Үүсгэсэн хэрэглэгч",
    accessorFn: (barcode) => barcode.createdBy,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.createdBy}</div>,
  },
  {
    accessorKey: "Үүсгэсэн огноо",
    accessorFn: (barcode) => barcode.createdOn,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.createdOn}</div>,
  },
  {
    accessorKey: "Зассан хэрэглэгч",
    accessorFn: (barcode) => barcode.modifiedBy,
    header: ({ column }) => <DataTableColumnHeader title="Зассан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedBy}</div>,
  },
  {
    accessorKey: "Зассан огноо",
    accessorFn: (barcode) => barcode.modifiedOn,
    header: ({ column }) => <DataTableColumnHeader title="Зассан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedOn}</div>,
  },
  {
    id: "isDeleted",
    accessorFn: (barcode) => barcode.isDeleted,
    enableHiding: false,
  },
  {
    accessorKey: "Устгасан хэрэглэгч",
    accessorFn: (barcode) => barcode.deletedBy,
    header: ({ column }) => <DataTableColumnHeader title="Устгасан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.deletedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Устгасан огноо",
    accessorFn: (barcode) => barcode.deletedOn,
    header: ({ column }) => <DataTableColumnHeader title="Устгасан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.deletedOn}</div>,
    enableSorting: false,
  },
  {
    id: "actions",
    cell: ({ row }) => (
      <div className="flex justify-end">
        <RowActions barcode={row.original} onChanged={onChanged} />
      </div>
    ),
  },
]
