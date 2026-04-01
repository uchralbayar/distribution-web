import { ShipmentResponse } from "./shipment-schema"
import { ColumnDef } from "@tanstack/react-table"

export const ShipmentColumns: ColumnDef<ShipmentResponse>[] = [
  {
    accessorKey: "Ачилтын дугаар",
    accessorFn: (p) => p.number,
    header: "Ачилтын дугаар",
    cell: ({ row }) => <div className="font-semibold">{row.original.number}</div>,
  },
  {
    accessorKey: "Байршил",
    header: "Байршил",
    cell: ({ row }) => <div>{row.original.storageName}</div>,
  },
  {
    accessorKey: "Явсан км",
    header: "Явсан км",
    cell: ({ row }) => <div>{row.original.distance}</div>,
  },
  {
    accessorKey: "Нийт дүн",
    header: "Нийт дүн",
    cell: ({ row }) => <div>{row.original.totalVolume}</div>,
  },
  {
    accessorKey: "Огноо",
    header: "Огноо",
    cell: ({ row }) => <div>{row.original.date}</div>,
  },
]
