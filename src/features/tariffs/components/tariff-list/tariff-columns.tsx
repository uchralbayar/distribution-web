import { TariffListResponse } from "../../types/tariff-list-response"
import { RowActions } from "./row-actions"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"

interface IProps {
  onChanged: () => void
}

const TariffColumns = ({ onChanged }: IProps): ColumnDef<TariffListResponse>[] => [
  {
    accessorKey: "Тарифын төрөл",
    accessorFn: (tariff) => tariff.type.id,
    header: ({ column }) => <DataTableColumnHeader title="Тарифын төрөл" column={column} />,
    cell: ({ row }) => <div>{row.original.type.description}</div>,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
  },
  {
    accessorKey: "Бараа гаргалтын төрөл",
    accessorFn: (tariff) => tariff.saleType.id,
    header: ({ column }) => <DataTableColumnHeader title="Бараа гаргалтын төрөл" column={column} />,
    cell: ({ row }) => <div>{row.original.saleType.description}</div>,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
  },
  {
    accessorKey: "Чухалын зэрэг",
    accessorFn: (tariff) => tariff.priority.id,
    header: ({ column }) => <DataTableColumnHeader title="Чухалын зэрэг" column={column} />,
    cell: ({ row }) => <div>{row.original.priority.description}</div>,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
  },
  {
    accessorKey: "Эхлэх огноо",
    header: ({ column }) => <DataTableColumnHeader title="Эхлэх огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.beginDate}</div>,
  },
  {
    accessorKey: "Дуусах огноо",
    header: ({ column }) => <DataTableColumnHeader title="Дуусах огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.EndDate}</div>,
  },
  {
    accessorKey: "Тариф",
    accessorFn: (tariff) => tariff.price,
    header: ({ column }) => <DataTableColumnHeader title="Тариф" column={column} />,
    cell: ({ row }) => <div>{row.original.price}</div>,
  },
  {
    accessorKey: "Үүсгэсэн хэрэглэгч",
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.createdBy}</div>,
  },
  {
    accessorKey: "Үүсгэсэн огноо",
    header: ({ column }) => <DataTableColumnHeader title="Үүсгэсэн огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.createdOn}</div>,
  },
  {
    accessorKey: "Зассан хэрэглэгч",
    header: ({ column }) => <DataTableColumnHeader title="Зассан хэрэглэгч" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedBy}</div>,
  },
  {
    accessorKey: "Зассан огноо",
    header: ({ column }) => <DataTableColumnHeader title="Зассан огноо" column={column} />,
    cell: ({ row }) => <div>{row.original.modifiedOn}</div>,
  },
  {
    id: "actions",
    cell: ({ row }) => <RowActions row={row} onChanged={onChanged} />,
  },
]

export default TariffColumns
