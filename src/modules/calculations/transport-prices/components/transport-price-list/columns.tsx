import { TransportPriceResponse } from "../../types/response"
import { EditPriceSheet } from "../edit-price-sheet"
import ActiveOrDeactivatePriceDialog from "./active-or-deactive-price-dialog"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"

export const TransportPriceColumns: ColumnDef<TransportPriceResponse>[] = [
  {
    accessorKey: "Захиалгын төрөл",
    accessorFn: (entity) => entity.orderType.id,
    header: ({ column }) => <DataTableColumnHeader title="Захиалгын төрөл" column={column} />,
    cell: ({ row }) => <div>{row.original.orderType.description}</div>,
    enableSorting: true,
  },
  {
    accessorKey: "Чухлын зэрэг",
    accessorFn: (entity) => entity.orderPriority.id,
    header: ({ column }) => <DataTableColumnHeader title="Чухлын зэрэг" column={column} />,
    cell: ({ row }) => <div>{row.original.orderPriority.description}</div>,
    enableSorting: true,
  },
  {
    accessorKey: "Мөрдөгдөх огноо",
    accessorFn: (entity) => entity.beginDate,
    header: ({ column }) => <DataTableColumnHeader title="Мөрдөгдөх огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.beginDate}</div>,
    enableSorting: true,
  },
  {
    accessorKey: "Тээврийн тариф",
    header: "Тээврийн тариф",
    cell: ({ row }) => (
      <div className="text-center">{row.original.shippingAmount.toLocaleString("en-us")} ₮</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Ачигч, түгээгчийн тариф",
    header: "Ачигч, түгээгчийн тариф",
    cell: ({ row }) => (
      <div className="text-center">{row.original.distributingAmount.toLocaleString("en-us")} ₮</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Төлөв",
    accessorFn: (entity) => entity.isActive,
    header: ({ column }) => <DataTableColumnHeader title="Төлөв" column={column} />,
    cell: ({ row }) => (
      <ActiveOrDeactivatePriceDialog id={row.original.id} isActive={row.original.isActive} />
    ),
    enableSorting: true,
  },
  {
    accessorKey: "Үүсгэсэн хэрэглэгч",
    header: "Үүсгэсэн хэрэглэгч",
    cell: ({ row }) => <div>{row.original.createdBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн огноо",
    header: "Үүсгэсэн огноо",
    cell: ({ row }) => <div>{row.original.createdOn}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан хэрэглэгч",
    header: "Зассан хэрэглэгч",
    cell: ({ row }) => <div>{row.original.modifiedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан огноо",
    header: "Зассан огноо",
    cell: ({ row }) => <div>{row.original.modifiedOn}</div>,
    enableSorting: false,
  },

  {
    accessorKey: "Устгасан огноо",
    header: "Устгасан огноо",
    cell: ({ row }) => <div>{row.original.deletedOn}</div>,
    enableSorting: false,
  },
  {
    id: "actions",
    cell: ({ row }) => (
      <div className="flex justify-end gap-2">
        <EditPriceSheet editD={row.original} />
      </div>
    ),
    maxSize: 20,
  },
]
