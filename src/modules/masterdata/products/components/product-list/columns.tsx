import { ProductSummaryResponse } from "../../types/ProductSummaryResponse"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

interface IProps {
  onChanged: () => void
}

export const columns = ({ onChanged }: IProps): ColumnDef<ProductSummaryResponse>[] => [
  {
    accessorKey: "Код",
    accessorFn: (product) => product.sku,
    header: ({ column }) => <DataTableColumnHeader title="Код" column={column} />,
    cell: ({ row }) => (
      <div className="font-semibold">
        <Link href={`/infos/products/${row.original.id}`} className="hover:text-info">
          {row.original.sku}
        </Link>
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Нэр",
    accessorFn: (product) => product.name,
    header: ({ column }) => <DataTableColumnHeader title="Нэр" column={column} />,
    cell: ({ row }) => <div>{row.original.name}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Бүлэг",
    accessorFn: (product) => product.groupName,
    header: ({ column }) => <DataTableColumnHeader title="Бүлэг" column={column} />,
    cell: ({ row }) => <div>{row.original.groupName}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Ангилал",
    accessorFn: (product) => product.categoryName,
    header: ({ column }) => <DataTableColumnHeader title="Ангилал" column={column} />,
    cell: ({ row }) => <div>{row.original.categoryName}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Бренд",
    accessorFn: (product) => product.brandName,
    header: ({ column }) => <DataTableColumnHeader title="Бренд" column={column} />,
    cell: ({ row }) => <div>{row.original.brandName}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Бэлтгэн нийлүүлэгч",
    accessorFn: (product) => product.vendorName,
    header: ({ column }) => <DataTableColumnHeader title="Бэлтгэн нийлүүлэгч" column={column} />,
    cell: ({ row }) => (
      <div>{row.original.vendorName ? `${row.original.vendorName} - ${row.original.vendorCode}` : ""}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Жин (кг)",
    accessorFn: (product) => product.weight,
    header: ({ column }) => <DataTableColumnHeader title="Жин (кг)" column={column} />,
    cell: ({ row }) => <div>{row.original.weight}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Эзлэхүүн (м3)",
    accessorFn: (product) => product.volume,
    header: ({ column }) => <DataTableColumnHeader title="Эзлэхүүн (м3)" column={column} />,
    cell: ({ row }) => <div>{row.original.volume}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Хайрцаг дахь тоо",
    accessorFn: (product) => product.quantityInBox,
    header: ({ column }) => <DataTableColumnHeader title="Хайрцаг дахь тоо" column={column} />,
    cell: ({ row }) => <div>{row.original.quantityInBox}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үзүүлэлт 1",
    accessorFn: (product) => product.property1,
    header: ({ column }) => <DataTableColumnHeader title="Үзүүлэлт 1" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original.property1}</div>,
  },
  {
    accessorKey: "Баркод(ууд)",
    accessorFn: (product) => product.barcodes,
    header: ({ column }) => <DataTableColumnHeader title="Баркод(ууд)" column={column} />,
    cell: ({ row }) => <div>{row.original.barcodes}</div>,
  },
  {
    accessorKey: "Идэвхитэй эсэх",
    accessorFn: (product) => product.isActive,
    header: ({ column }) => <DataTableColumnHeader title="Идэвхитэй эсэх" column={column} />,
    cell: ({ row }) => <div className="text-center">{row.original.isActive ? "Тийм" : "Үгүй"}</div>,
  },
  {
    accessorKey: "Интеграц үүсгэсэн эсэх",
    accessorFn: (product) => product.byIntegration,
    header: ({ column }) => <DataTableColumnHeader title="Интеграц үүсгэсэн эсэх" column={column} />,
    cell: ({ row }) => <div className="text-center">{row.original.byIntegration ? "Тийм" : "Үгүй"}</div>,
  },
  {
    accessorKey: "Үүсгэсэн хэрэглэгч",
    accessorFn: (product) => product.createdBy,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.createdBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн огноо",
    accessorFn: (product) => product.createdOn,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.createdOn}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан хэрэглэгч",
    accessorFn: (product) => product.modifiedBy,
    header: ({ column }) => <DataTableColumnHeader title="Зассан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан огноо",
    accessorFn: (product) => product.modifiedOn,
    header: ({ column }) => <DataTableColumnHeader title="Зассан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedOn}</div>,
    enableSorting: false,
  },
  {
    id: "isDeleted",
    accessorFn: (product) => product.isDeleted,
    enableHiding: false,
  },
  {
    accessorKey: "Устгасан хэрэглэгч",
    accessorFn: (product) => product.deletedBy,
    header: ({ column }) => <DataTableColumnHeader title="Устгасан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.deletedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Устгасан огноо",
    accessorFn: (product) => product.deletedOn,
    header: ({ column }) => <DataTableColumnHeader title="Устгасан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.deletedOn}</div>,
    enableSorting: false,
  },
  {
    id: "actions",
    cell: ({ row }) => (
      <div className="flex justify-end">
        <RowActions product={row.original} onChanged={onChanged} />
      </div>
    ),
  },
]
