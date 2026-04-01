import { BarcodeFilterResponse } from "./barcode-filter-schema"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import { Circle } from "lucide-react"
import React from "react"

interface IProps {
  onItemAddedResponse: (barcode: BarcodeFilterResponse) => void
}

const BarcodeFilterColumns = ({ onItemAddedResponse }: IProps): ColumnDef<BarcodeFilterResponse>[] => [
  {
    accessorKey: "Сонгох",
    accessorFn: (p) => p.id,
    header: ({ column }) => <DataTableColumnHeader title="Сонгох" column={column} />,
    cell: ({ row }) => (
      <Circle
        className="h-5 w-5 cursor-pointer text-center hover:text-info"
        onClick={() => {
          onItemAddedResponse(row.original)
        }}
      />
    ),
  },
  {
    accessorKey: "Баркодын нэр",
    accessorFn: (p) => p.name,
    header: ({ column }) => <DataTableColumnHeader title="Баркодын нэр" column={column} />,
    cell: ({ row }) => <div className="font-semibold">{row.original?.name}</div>,
  },
  {
    accessorKey: "Барааны код",
    accessorFn: (p) => p.productSku,
    header: ({ column }) => <DataTableColumnHeader title="Барааны код" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original?.productSku}</div>,
  },
  {
    accessorKey: "Барааны нэр",
    accessorFn: (p) => p.productName,
    header: ({ column }) => <DataTableColumnHeader title="Барааны нэр" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original?.productName}</div>,
  },
  {
    accessorKey: "Тоо хэмжээ",
    accessorFn: (p) => p.quantity,
    header: ({ column }) => <DataTableColumnHeader title="Тоо хэмжээ" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original?.quantity}</div>,
  },
]

export default BarcodeFilterColumns
