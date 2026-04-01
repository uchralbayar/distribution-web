import { PackageResponse } from "../package-scheme"
import { ProductResponse } from "./product-schema"
import SetVolumeButton from "./set-volume/set-volume-button"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

interface IProps {
  packages: PackageResponse
  onChanged: () => void
}

export const ProductColumns = ({ packages, onChanged }: IProps): ColumnDef<ProductResponse>[] => {
  const columns: ColumnDef<ProductResponse>[] = [
    {
      accessorKey: "Баркод",
      accessorFn: (product) => product.barcodeId!,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Баркод" />,
      cell: ({ row }) => (
        <div>
          <Link href={`/infos/barcodes/${row.original.barcodeId}`} className="hover:text-info">
            {row.original.barcodeId}
          </Link>
        </div>
      ),
      footer: ({ table }) => <div>{table.getFilteredRowModel().rows.length}</div>,
      enableSorting: false,
    },
    {
      accessorKey: "Барааны код",
      accessorFn: (product) => product.productSku!,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Барааны код" />,
      cell: ({ row }) => (
        <div>
          <Link href={`/infos/products/${row.original.productId}`} className="hover:text-info">
            {row.original.productSku}
          </Link>
        </div>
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
      accessorKey: "Тоо хэмжээ",
      accessorFn: (product) => product.quantity,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Тоо хэмжээ" className="justify-end" />
      ),
      cell: ({ row }) => <div className="px-4 text-right">{row.original.quantity.toLocaleString()}</div>,
      footer: ({ table }) => (
        <div className="px-4 text-right">
          {table
            .getFilteredRowModel()
            .rows.reduce((total, row) => total + row.original.quantity, 0)
            .toLocaleString()}
        </div>
      ),
      enableSorting: false,
    },
    {
      accessorKey: "Хүлээн авсан тоо",
      accessorFn: (product) => product.receivedQuantity,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Хүлээн авсан тоо" className="justify-end" />
      ),
      cell: ({ row }) => (
        <div className="px-4 text-right">{row.original.receivedQuantity.toLocaleString()}</div>
      ),
      footer: ({ table }) => (
        <div className="px-4 text-right">
          {table
            .getFilteredRowModel()
            .rows.reduce((total, row) => total + row.original.receivedQuantity, 0)
            .toLocaleString()}
        </div>
      ),
      enableSorting: false,
    },
    {
      accessorKey: "Буцаасан тоо",
      accessorFn: (product) => product.returnQuantity,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Буцаасан тоо" className="justify-end" />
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
      accessorKey: "Буцаасан шалтгаан",
      accessorFn: (product) => product?.returnReasonType?.description,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Буцаасан шалтгаан" />,
      cell: ({ row }) => <div>{row.original.returnReasonType?.description}</div>,
      enableSorting: false,
    },
    {
      accessorKey: "Нэгж жин (кг)",
      accessorFn: (product) => product.productWeight,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} className="justify-end" title="Нэгж жин (кг)" />
      ),
      cell: ({ row }) => (
        <div className="px-4 text-right">{row.original.productWeight.toLocaleString()}</div>
      ),
      footer: ({ table }) => (
        <div className="px-4 text-right">
          {table
            .getFilteredRowModel()
            .rows.reduce((total, row) => total + row.original.productWeight, 0)
            .toLocaleString()}
        </div>
      ),
      enableSorting: false,
    },
    {
      accessorKey: "Нэгж эзлэхүүн (м3)",
      accessorFn: (product) => product.productVolume,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} className="justify-end" title="Нэгж эзлэхүүн (м3)" />
      ),
      cell: ({ row }) => (
        <div className="px-4 text-right">{row.original.productVolume.toLocaleString()}</div>
      ),
      footer: ({ table }) => (
        <div className="px-4 text-right">
          {table
            .getFilteredRowModel()
            .rows.reduce((total, row) => total + row.original.productVolume, 0)
            .toLocaleString()}
        </div>
      ),
      enableSorting: false,
    },
    {
      accessorKey: "Нийт жин (кг)",
      accessorFn: (product) => product.totalWeight,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} className="justify-end" title="Нийт жин (кг)" />
      ),
      cell: ({ row }) => <div className="px-4 text-right">{row.original.totalWeight.toLocaleString()}</div>,
      footer: ({ table }) => (
        <div className="px-4 text-right">
          {table
            .getFilteredRowModel()
            .rows.reduce((total, row) => total + row.original.totalWeight, 0)
            .toLocaleString()}
        </div>
      ),
      enableSorting: false,
    },
    {
      accessorKey: "Нийт эзлэхүүн (м3)",
      accessorFn: (product) => product.totalVolume,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} className="justify-end" title="Нийт эзлэхүүн (м3)" />
      ),
      cell: ({ row }) => <div className="px-4 text-right">{row.original.totalVolume.toLocaleString()}</div>,
      footer: ({ table }) => (
        <div className="px-4 text-right">
          {table
            .getFilteredRowModel()
            .rows.reduce((total, row) => total + row.original.totalVolume, 0)
            .toLocaleString()}
        </div>
      ),
      enableSorting: false,
    },
    {
      accessorKey: "Тохируулсан эзлэхүүн (м3)",
      accessorFn: (product) => product.volume,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} className="justify-end" title="Тохируулсан эзлэхүүн (м3)" />
      ),
      cell: ({ row }) => <div className="px-4 text-right">{row.original.volume.toLocaleString()}</div>,
      footer: ({ table }) => (
        <div className="px-4 text-right">
          {table
            .getFilteredRowModel()
            .rows.reduce((total, row) => total + row.original.volume, 0)
            .toLocaleString()}
        </div>
      ),
      enableSorting: false,
    },
    {
      id: "actions",
      cell: ({ row }) => {
        return (
          <div className="flex items-center justify-end gap-3">
            <SetVolumeButton packages={packages} item={row.original} onItemUpdated={() => onChanged()} />
          </div>
        )
      },
    },
  ]

  return columns
}
