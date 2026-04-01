import { StorageSummaryResponse } from "../../types/StorageSummaryResponse"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import React from "react"

interface IProps {
  onChanged: () => void
}

export const columns = ({ onChanged }: IProps): ColumnDef<StorageSummaryResponse>[] => [
  {
    accessorKey: "Код",
    accessorFn: (storage) => storage.code,
    header: ({ column }) => <DataTableColumnHeader title="Код" column={column} />,
    cell: ({ row }) => <div>{row.original.code}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нэр",
    accessorFn: (storage) => storage.name,
    header: ({ column }) => <DataTableColumnHeader title="Нэр" column={column} />,
    cell: ({ row }) => <div>{row.original.name}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Салбар",
    accessorFn: (storage) => storage.divisionId,
    header: ({ column }) => <DataTableColumnHeader title="Салбар" column={column} />,
    cell: ({ row }) => <div>{`${row.original.divisionCode} - ${row.original.divisionName}`}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нөөц талбар 1",
    accessorFn: (storage) => storage.resource1,
    header: ({ column }) => <DataTableColumnHeader title="Нөөц талбар 1" column={column} />,
    cell: ({ row }) => <div>{row.original.resource1}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нөөц талбар 2",
    accessorFn: (storage) => storage.resource2,
    header: ({ column }) => <DataTableColumnHeader title="Нөөц талбар 2" column={column} />,
    cell: ({ row }) => <div>{row.original.resource2}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Нөөц талбар 3",
    accessorFn: (storage) => storage.resource3,
    header: ({ column }) => <DataTableColumnHeader title="Нөөц талбар 3" column={column} />,
    cell: ({ row }) => <div>{row.original.resource3}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Хөдөлгөөний захиалга бэлтгэхгүй",
    accessorFn: (storage) => storage.cannotBeUsedAsMovementSource,
    header: ({ column }) => (
      <DataTableColumnHeader title="Хөдөлгөөний захиалга бэлтгэхгүй" column={column} />
    ),
    cell: ({ row }) => <div>{row.original.cannotBeUsedAsMovementSource ? "Тийм" : "Үгүй"}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Идэвхитэй эсэх",
    accessorFn: (storage) => storage.isActive,
    header: ({ column }) => <DataTableColumnHeader title="Идэвхитэй эсэх" column={column} />,
    cell: ({ row }) => <div>{row.original.isActive ? "Тийм" : "Үгүй"}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн хэрэглэгч",
    accessorFn: (storage) => storage.createdBy,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.createdBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Үүсгэсэн огноо",
    accessorFn: (storage) => storage.createdOn,
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.createdOn}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан хэрэглэгч",
    accessorFn: (storage) => storage.modifiedBy,
    header: ({ column }) => <DataTableColumnHeader title="Зассан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зассан огноо",
    accessorFn: (storage) => storage.modifiedOn,
    header: ({ column }) => <DataTableColumnHeader title="Зассан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedOn}</div>,
    enableSorting: false,
  },
  {
    id: "isDeleted",
    accessorFn: (storage) => storage.isDeleted,
    enableHiding: false,
  },
  {
    accessorKey: "Устгасан хэрэглэгч",
    accessorFn: (storage) => storage.deletedBy,
    header: ({ column }) => <DataTableColumnHeader title="Устгасан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.deletedBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Устгасан огноо",
    accessorFn: (storage) => storage.deletedOn,
    header: ({ column }) => <DataTableColumnHeader title="Устгасан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.deletedOn}</div>,
    enableSorting: false,
  },
  {
    id: "actions",
    cell: ({ row }) => (
      <div className="flex justify-end">
        <RowActions storage={row.original} onChanged={onChanged} />
      </div>
    ),
    maxSize: 20,
  },
]
