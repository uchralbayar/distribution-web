import { MessageResponse } from "../../data/contracts/MessageResponse"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import React from "react"

export const MessageColumns = (module: number, isInbox: boolean): ColumnDef<MessageResponse>[] => [
  {
    accessorKey: "OccurredOn",
    accessorFn: (entity) => entity.occurredOn,
    header: ({ column }) => <DataTableColumnHeader title="OccurredOn" column={column} />,
    cell: ({ row }) => <div>{row.original.occurredOn}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Type",
    accessorFn: (entity) => entity.type,
    header: ({ column }) => <DataTableColumnHeader title="Type" column={column} />,
    cell: ({ row }) => <div>{row.original.type}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "ProcessedOn",
    accessorFn: (entity) => entity.processedOn,
    header: ({ column }) => <DataTableColumnHeader title="ProcessedOn" column={column} />,
    cell: ({ row }) => <div>{row.original.processedOn}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Error",
    accessorFn: (entity) => entity.error,
    header: ({ column }) => <DataTableColumnHeader title="Error" column={column} />,
    cell: ({ row }) => <div>{row.original.error}</div>,
    enableSorting: false,
  },
  {
    id: "actions",
    cell: ({ row }) => (
      <div className="flex justify-end">
        <RowActions entity={row.original} module={module} isInbox={isInbox} />
      </div>
    ),
    maxSize: 20,
  },
]
