import { MovementDetailResponse } from "../movement-detail-schema"
import { ChangeDifferenceReasonButton } from "./change-difference-reason/change-difference-reason-button"
import { IncomeItemResponse } from "./income-item-schema"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

interface IProps {
  movement: MovementDetailResponse
  onChanged: () => void
}

export const IncomeItemColumns = ({ movement, onChanged }: IProps): ColumnDef<IncomeItemResponse>[] => {
  const columns: ColumnDef<IncomeItemResponse>[] = [
    {
      accessorKey: "Баркод",
      accessorFn: (product) => product.barcodeId!,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Баркод" />,
      cell: ({ row }) => (
        <Link href={`/infos/barcodes/${row.original.barcodeId}`} className="font-semibold hover:text-info">
          {row.original.barcodeId}
        </Link>
      ),
      footer: ({ table }) => <div>{table.getFilteredRowModel().rows.length}</div>,
      enableSorting: false,
    },
    {
      accessorKey: "Барааны код",
      accessorFn: (product) => product.productSku!,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Барааны код" />,
      cell: ({ row }) => (
        <Link href={`/infos/products/${row.original.productId}`} className="font-semibold hover:text-info">
          {row.original.productSku}
        </Link>
      ),
      enableSorting: false,
    },
    {
      accessorKey: "Барааны нэр",
      accessorFn: (product) => product.productName,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Барааны нэр" />,
      cell: ({ row }) => {
        return <>{row.original.productName}</>
      },
      enableSorting: false,
    },
    {
      accessorKey: "Барааны үзүүлэлт 1",
      accessorFn: (product) => product.productProperty1!,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Барааны үзүүлэлт 1" />,
      cell: ({ row }) => <div>{row.original.productProperty1}</div>,
      enableSorting: false,
    },
    {
      accessorKey: "Зарлагын тоо хэмжээ",
      accessorFn: (product) => product.outcomeQuantity,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Зарлагын тоо хэмжээ" className="justify-end" />
      ),
      cell: ({ row }) => (
        <div className="px-4 text-right">{row.original.outcomeQuantity.toLocaleString()}</div>
      ),
      footer: ({ table }) => (
        <div className="px-4 text-right">
          {table
            .getFilteredRowModel()
            .rows.reduce((total, row) => total + row.original.outcomeQuantity, 0)
            .toLocaleString()}
        </div>
      ),
      enableSorting: false,
    },
    {
      accessorKey: "Орлогын тоо хэмжээ",
      accessorFn: (product) => product.incomeQuantity,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Орлогын тоо хэмжээ" className="justify-end" />
      ),
      cell: ({ row }) => (
        <div className="px-4 text-right">{row.original.incomeQuantity.toLocaleString()}</div>
      ),
      footer: ({ table }) => (
        <div className="px-4 text-right">
          {table
            .getFilteredRowModel()
            .rows.reduce((total, row) => total + row.original.incomeQuantity, 0)
            .toLocaleString()}
        </div>
      ),
      enableSorting: false,
    },
    {
      accessorKey: "Хүлээн авсан тайлбар",
      accessorFn: (product) => product.receivedCommentType?.id,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Хүлээн авсан тайлбар" />,
      cell: ({ row }) => <div>{row.original.receivedCommentType?.description ?? "-"}</div>,
      enableSorting: false,
    },
    {
      accessorKey: "Буцаалт",
      accessorFn: (product) => product.returnQuantity,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Буцаалт" className="justify-end" />
      ),
      cell: ({ row }) => (
        <div className="px-4 text-right">{row.original.returnQuantity.toLocaleString()}</div>
      ),
      footer: ({ table }) => (
        <div className="px-4 text-right">
          {table
            .getFilteredRowModel()
            .rows.reduce((total, row) => total + row.original.returnQuantity, 0)
            .toLocaleString()}
        </div>
      ),
      enableSorting: false,
    },
    {
      accessorKey: "Зөрүү",
      accessorFn: (product) => product.differenceQuantity,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Зөрүү" className="justify-end" />
      ),
      cell: ({ row }) => (
        <div className="px-4 text-right">{row.original.differenceQuantity.toLocaleString()}</div>
      ),
      footer: ({ table }) => (
        <div className="px-4 text-right">
          {table
            .getFilteredRowModel()
            .rows.reduce((total, row) => total + row.original.differenceQuantity, 0)
            .toLocaleString()}
        </div>
      ),
      enableSorting: false,
    },
    {
      accessorKey: "Зөрүү шалтгаан",
      accessorFn: (product) => product.differenceReasonType?.id,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Зөрүү шалтгаан" />,
      cell: ({ row }) => <div>{row.original.differenceReasonType?.description ?? "-"}</div>,
      enableSorting: false,
    },
    {
      id: "actions",
      cell: ({ row }) => {
        return (
          <div className="flex items-center justify-end gap-3">
            <ChangeDifferenceReasonButton
              movement={movement}
              incomeItem={row.original}
              onItemUpdated={() => onChanged()}
            />
          </div>
        )
      },
    },
  ]

  return columns
}
