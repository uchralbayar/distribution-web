import { CalculationRowActions } from "./calculation-row-actions"
import { CalculationResponse } from "./calculation-schema"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

interface IProps {
  onChanged: () => void
}

const CalculationColumns = ({ onChanged }: IProps): ColumnDef<CalculationResponse>[] => [
  {
    accessorKey: "Дугаар",
    accessorFn: (shippingCalculation) => shippingCalculation.number,
    header: () => "Дугаар",
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/calculations/${row.original.id}`} className="hover:text-info">
          {row.original.number}
        </Link>
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Огноо",
    accessorFn: (ShippingCalculation) => ShippingCalculation.date,
    header: ({ column }) => <DataTableColumnHeader title="Огноо" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original.date}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Тооцооны утга",
    accessorFn: (ShippingCalculation) => ShippingCalculation.description,
    header: ({ column }) => <DataTableColumnHeader title="Тооцооны утга" column={column} />,
    cell: ({ row }) => <div>{row.original.description}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Түгээлтийн тоо",
    accessorFn: (ShippingCalculation) => ShippingCalculation.distributeCount,
    header: ({ column }) => (
      <DataTableColumnHeader title="Түгээлтийн тоо" column={column} className="justify-end" />
    ),
    cell: ({ row }) => (
      <div className="px-4 text-right">{row.original.distributeCount?.toLocaleString()}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Нэхэмжлэхийн тоо",
    accessorFn: (ShippingCalculation) => ShippingCalculation.invoiceCount,
    header: ({ column }) => (
      <DataTableColumnHeader title="Нэхэмжлэхийн тоо" column={column} className="justify-end" />
    ),
    cell: ({ row }) => <div className="mr-4 text-right">{row.original.invoiceCount.toLocaleString()}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нийт эзлэхүүн (м3)",
    accessorFn: (ShippingCalculation) => ShippingCalculation.totalVolume,
    header: ({ column }) => (
      <DataTableColumnHeader title="Нийт эзлэхүүн (м3)" column={column} className="justify-end" />
    ),
    cell: ({ row }) => <div className="mr-4 text-right">{row.original.totalVolume.toLocaleString()}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нийт явсан км",
    accessorFn: (ShippingCalculation) => ShippingCalculation.totalDistance,
    header: ({ column }) => (
      <DataTableColumnHeader title="Нийт явсан км" column={column} className="justify-end" />
    ),
    cell: ({ row }) => <div className="mr-4 text-right">{row.original.totalDistance.toLocaleString()}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нийт дүн",
    accessorFn: (ShippingCalculation) => ShippingCalculation.totalAmount,
    header: ({ column }) => (
      <DataTableColumnHeader title="Нийт дүн" column={column} className="justify-end" />
    ),
    cell: ({ row }) => <div className="mr-4 text-right">{row.original.totalAmount.toLocaleString()}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Төлөв",
    accessorFn: (ShippingCalculation) => ShippingCalculation.status.id,
    header: ({ column }) => <DataTableColumnHeader title="Төлөв" column={column} />,
    cell: ({ row }) => <div>{row.original.status.description}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн хэрэглэгч",
    accessorFn: (ShippingCalculation) => ShippingCalculation.createdBy,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.createdBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн огноо",
    accessorFn: (ShippingCalculation) => ShippingCalculation.createdOn,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.createdOn}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан хэрэглэгч",
    accessorFn: (ShippingCalculation) => ShippingCalculation.modifiedBy,
    header: ({ column }) => <DataTableColumnHeader title="Зассан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан огноо",
    accessorFn: (ShippingCalculation) => ShippingCalculation.modifiedOn,
    header: ({ column }) => <DataTableColumnHeader title="Зассан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedOn}</div>,
    enableSorting: false,
  },
  {
    id: "actions",
    cell: ({ row }) => <CalculationRowActions row={row} onChanged={onChanged} />,
  },
]

export default CalculationColumns
