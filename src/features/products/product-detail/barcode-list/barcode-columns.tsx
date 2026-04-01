import { ProductDetailResponse } from "../product-detail-schema"
import { BarcodeResponse } from "./barcode-schema"
import DeleteProductItemButton from "./delete-product-item/delete-product-item-button"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

interface IProps {
  product: ProductDetailResponse
  onChanged: () => void
}

const BarcodeColumns = ({ product, onChanged }: IProps): ColumnDef<BarcodeResponse>[] => [
  {
    accessorKey: "Баркод",
    accessorFn: (p) => p.id,
    header: ({ column }) => <DataTableColumnHeader title="Баркод" column={column} />,
    cell: ({ row }) => (
      <div>
        <Link href={`/infos/barcodes/${row.original?.id}`} className="hover:text-info">
          {row.original?.id}
        </Link>
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Нэр",
    accessorFn: (p) => p.name,
    header: ({ column }) => <DataTableColumnHeader title="Нэр" column={column} />,
    cell: ({ row }) => <div>{row.original?.name}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Тоо хэмжээ",
    accessorFn: (p) => p.quantity,
    header: ({ column }) => <DataTableColumnHeader title="Тоо хэмжээ" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original?.quantity}</div>,
    enableSorting: false,
  },
  {
    id: "actions",
    cell: ({ row }) => {
      return (
        <div className="flex items-center justify-end gap-3">
          <DeleteProductItemButton
            product={product}
            item={row.original}
            onItemDeleted={() => onChanged()}
          />
        </div>
      )
    },
  },
]

export default BarcodeColumns
