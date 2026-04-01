import ChangeWarehouseButton from "./buttons/ChangeWarehouseButton"
import EditRefundItemButton from "./buttons/EditRefundItemButton"
import RemoveRefundItemButton from "./buttons/RemoveRefundItemButton"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { Checkbox } from "@/components/ui/checkbox"
import { IRefundItemResponse } from "@/features/refunds/types/Responses/IRefundItemResponse"
import { IRefundResponse } from "@/features/refunds/types/Responses/IRefundResponse"
import { ColumnDef } from "@tanstack/react-table"

interface IProps {
  refund: IRefundResponse
  onDataChanged: () => void
}

export const RefundItemTableColumns = ({
  refund,
  onDataChanged,
}: IProps): ColumnDef<IRefundItemResponse>[] => {
  const columns: ColumnDef<IRefundItemResponse>[] = [
    {
      id: "select",
      header:
        refund.status.id < 1
          ? ({ table }) => (
              <Checkbox
                disabled={refund.status.id != 0}
                checked={table.getIsAllPageRowsSelected()}
                onCheckedChange={(value) => {
                  table.toggleAllPageRowsSelected(!!value)
                }}
                aria-label="Select all"
              />
            )
          : undefined,
      cell:
        refund.status.id < 1
          ? ({ row, table }) => (
              <Checkbox
                disabled={refund.status.id != 0}
                checked={row.getIsSelected()}
                onCheckedChange={(value) => {
                  row.toggleSelected(!!value)
                }}
                aria-label="Select row"
              />
            )
          : undefined,
    },
    {
      accessorKey: "Барааны код",
      accessorFn: (original) => original.product?.sku,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Барааны код" />,
      cell: ({ row }) => <div>{row.original.product?.sku}</div>,
    },
    {
      accessorKey: "Барааны нэр",
      accessorFn: (original) => original.product?.name,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Барааны нэр" />,
      cell: ({ row }) => {
        return <>{row.original.product?.name}</>
      },
    },
    {
      accessorKey: "Эзэлхүүн /м3/",
      accessorFn: (or) => or.product?.volume,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Эзэлхүүн /м3/" className="justify-end" />
      ),
      cell: ({ row }) => {
        return <div className="px-4 text-right">{row.original.product?.volume}</div>
      },
    },
    {
      accessorKey: "Жин /кг/",
      accessorFn: (or) => or.product?.weight,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Жин /кг/" className="justify-end" />
      ),
      cell: ({ row }) => <div className="px-4 text-right">{row.original.product?.weight}</div>,
    },
    {
      accessorKey: "Баркод",
      accessorFn: (or) => or.barcode,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Баркод" />,
      cell: ({ row }) => <>{row.original.barcode}</>,
    },
    // {
    //   accessorKey: "Баркодын төлөв",
    //   accessorFn: (or) => or.barcodeStatus,
    //   header: ({ column }) => <DataTableColumnHeader column={column} title="Баркодын төлөв" />,
    //   cell: ({ row }) => (
    //     <div className={`text-xs ${row.original.barcodeStatus == 2 ? "text-danger" : ""}`}>
    //       {row.original.barcodeStatusDescription}
    //     </div>
    //   ),
    // },
    {
      accessorKey: "Тоо хэмжээ",
      accessorFn: (or) => or.quantity,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Тоо хэмжээ" className="justify-end" />
      ),
      cell: ({ row }) => <div className="px-4 text-right">{row.original.quantity}</div>,
    },
    {
      accessorKey: "Буцаалтын шалтгаан",
      accessorFn: (or) => or.returnReasonTypeDescription,
      cell: ({ row }) => <div className="text-xs italic">{row.original.returnReasonTypeDescription}</div>,
    },
    {
      id: "actions",
      cell: ({ row }) => {
        return (
          <div className="flex items-center justify-end gap-3">
            <ChangeWarehouseButton
              refund={refund}
              items={row.original}
              onItemUpdated={() => onDataChanged()}
            />
            {row.original.isExternal ? (
              <ChangeWarehouseButton
                refund={refund}
                items={row.original}
                onItemUpdated={() => onDataChanged()}
              />
            ) : (
              <EditRefundItemButton
                refund={refund}
                item={row.original}
                onItemUpdated={() => onDataChanged()}
              />
            )}
            <RemoveRefundItemButton
              refund={refund}
              item={row.original}
              onItemDeleted={() => onDataChanged()}
            />
          </div>
        )
      },
    },
  ]

  return columns
}
