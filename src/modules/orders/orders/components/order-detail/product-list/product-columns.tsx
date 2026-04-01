import { OrderResponse } from "../order-schema"
import { ChangeWarehouseButton } from "./change-warehouse/change-warehouse-button"
import RemoveOrderItemButton from "./delete-order-item/delete-order-item-button"
import EditOrderItemButton from "./edit-order-item/edit-order-item-button"
import { ProductResponse } from "./product-schema"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { Checkbox } from "@/components/ui/checkbox"
import { ColumnDef } from "@tanstack/react-table"
import { Edit } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/router"
import React from "react"

interface IProps {
  order: OrderResponse
  onChanged: () => void
}

export const ProductColumns = ({ order, onChanged }: IProps): ColumnDef<ProductResponse>[] => {
  const columns: ColumnDef<ProductResponse>[] = [
    {
      id: "select",
      header: ({ table }) =>
        order?.status.id == 1 && (
          <Checkbox
            checked={table.getIsAllPageRowsSelected()}
            onCheckedChange={(value) => {
              table.toggleAllPageRowsSelected(!!value)
            }}
            aria-label="Select all"
          />
        ),
      cell: ({ row, table }) => {
        return (
          order?.status.id == 1 && (
            <Checkbox
              checked={row.getIsSelected()}
              onCheckedChange={(value) => {
                row.toggleSelected(!!value)
              }}
              aria-label="Select row"
            />
          )
        )
      },
    },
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
      accessorKey: "Бэлтгэх байршил",
      accessorFn: (product) => product.storageName,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Бэлтгэх байршил" />,
      cell: ({ row }) => (
        <p className="italic">
          {row.original.storageCode ? `${row.original.storageCode} - ${row.original.storageName}` : ""}
        </p>
      ),
      enableSorting: false,
    },
    {
      accessorKey: "Бараа бэлтгэгч",
      accessorFn: (product) => product.goodsPreparerName,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Бараа бэлтгэгч" />,
      cell: ({ row }) => <>{row.original.goodsPreparerName}</>,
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
      id: "actions",
      cell:
        order?.status.id < 2
          ? ({ row }) => {
              return (
                <div className="flex items-center justify-end gap-3">
                  <ChangeWarehouseButton
                    order={order}
                    item={row.original}
                    onItemUpdated={() => onChanged()}
                  />
                  <EditOrderItemButton order={order} itemId={row.original.id} />
                  <RemoveOrderItemButton
                    order={order}
                    item={row.original}
                    onItemDeleted={() => onChanged()}
                  />
                </div>
              )
            }
          : undefined,
    },
  ]

  return columns
}
