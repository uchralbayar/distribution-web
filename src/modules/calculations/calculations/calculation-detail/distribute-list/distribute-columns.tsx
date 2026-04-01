import { CalculationResponse } from "../calculation-schema"
import AddOrRemoveDistributeSwitch from "./add-or-remove-distribute-switch"
import { DeliveryResponse } from "./distribute-schema"
import { DateFilter } from "./faceted-filters/schema"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { Checkbox } from "@/components/ui/checkbox"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

interface IProps {
  calculation: CalculationResponse
  onChanged: () => void
}

export const DistributesColumns = ({ calculation, onChanged }: IProps): ColumnDef<DeliveryResponse>[] => [
  {
    id: "select",
    header: ({ table }) =>
      calculation?.status.id == 0 && (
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
        calculation?.status.id == 0 && (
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
    accessorKey: "Түгээлтийн дугаар",
    accessorFn: (p) => p.number,
    header: () => "Түгээлтийн дугаар",
    cell: ({ row }) => (
      <Link href={`/distributes/${row.original.id}`} className="font-semibold hover:text-info">
        {row.original.number}
      </Link>
    ),
    footer: ({ table }) => <div>{table.getFilteredRowModel().rows.length}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Огноо",
    accessorFn: (p) => p.date,
    header: ({ column }) => <DataTableColumnHeader title="Огноо" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original.date}</div>,
    filterFn: DateFilter,
    enableSorting: false,
  },
  {
    accessorKey: "Түгээгч",
    accessorFn: (p) => p.distributorId,
    header: ({ column }) => <DataTableColumnHeader title="Түгээгч" column={column} />,
    cell: ({ row }) => <div>{row.original.distributorName}</div>,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
    enableSorting: false,
  },
  {
    accessorKey: "Жолооч",
    accessorFn: (p) => p.transportDriverId,
    header: ({ column }) => <DataTableColumnHeader title="Жолооч" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original.transportDriver}</div>,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
    enableSorting: false,
  },
  {
    accessorKey: "Тээврийн хэрэгсэл",
    accessorFn: (p) => p.transportNumber,
    header: ({ column }) => <DataTableColumnHeader title="Тээврийн хэрэгсэл" column={column} />,
    cell: ({ row }) => (
      <div className="whitespace-nowrap">
        {`${row.original.transportNumber} (${row.original.transportModel} - ${row.original.transportVolume} м3)`}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Нийт эзлэхүүн (м3)",
    accessorFn: (order) => order.totalVolume,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Нийт эзлэхүүн (м3)" className="justify-end" />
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
    accessorKey: "Төлөв",
    accessorFn: (p) => p.status.id,
    header: ({ column }) => <DataTableColumnHeader title="Төлөв" column={column} />,
    cell: ({ row }) => <div>{row.original.status.description}</div>,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
    enableSorting: false,
  },
  {
    id: "actions",
    header: "Хуваарилах эсэх",
    cell: ({ row }) => (
      <AddOrRemoveDistributeSwitch
        calculationId={calculation.id!}
        distributeId={row.original.id}
        distributeNumber={row.original.number}
        checked={row.original.isChoose}
        disabled={calculation.status.id != 0}
        onSucceed={onChanged}
      />
    ),
  },
]
