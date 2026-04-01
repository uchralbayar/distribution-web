import DeleteCustomerBranchButton from "../detail-buttons/DeleteCustomerBranchButton"
import EditCustomerBranchButton from "../detail-buttons/EditCustomerBranchButton"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ICustomerAddressType } from "@/features/customers/types/Responses/customer-address-type"
import { ColumnDef } from "@tanstack/react-table"

interface IProps {
  customerId?: string
  onBranchUpdated: () => void
}

export const Columns = ({ customerId, onBranchUpdated }: IProps): ColumnDef<ICustomerAddressType>[] => {
  const columns: ColumnDef<ICustomerAddressType>[] = [
    {
      accessorKey: "Нэр",
      accessorFn: (or) => or.name,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Нэр" className="justify-center" />
      ),
      cell: ({ row }) => <div className="text-center">{row.original.name}</div>,
      filterFn: (row, id, value) => {
        return value.includes(row.getValue(id))
      },
      // size: 120,
    },
    {
      accessorKey: "Дэлгэрэнгүй хаяг",
      accessorFn: (or) => or.addressDescription,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Дэлгэрэнгүй хаяг" />,
      cell: ({ row }) => <div className="text-xs italic">{row.original.addressDescription}</div>,
      size: 200,
    },
    {
      accessorKey: "Бүсчлэл",
      accessorFn: (or) => or.regionName,
      header: ({ column }) => <DataTableColumnHeader column={column} title="Бүсчлэл" />,
      cell: ({ row }) => <div className="text-xs italic">{row.original.regionName}</div>,
      size: 200,
    },
    {
      accessorKey: "Үүсгэсэн хэрэглэгч",
      accessorFn: (or) => or.createdBy,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Үүсгэсэн хэрэглэгч" className="justify-center" />
      ),
      cell: ({ row }) => <div className="text-center">{row.original.createdBy}</div>,
      // size: 120,
    },
    {
      accessorKey: "Үүсгэсэн огноо",
      accessorFn: (or) => or.createdOn,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Үүсгэсэн огноо" className="justify-center" />
      ),
      cell: ({ row }) => <div className="text-center">{row.original.createdOn}</div>,
      // size: 120,
    },
    {
      accessorKey: "Зассан хэрэглэгч",
      accessorFn: (or) => or.modifiedBy,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Зассан хэрэглэгч" className="justify-center" />
      ),
      cell: ({ row }) => <div className="text-center">{row.original.modifiedBy}</div>,
      // size: 120,
    },
    {
      accessorKey: "Зассан огноо",
      accessorFn: (or) => or.modifiedOn,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Зассан огноо" className="justify-center" />
      ),
      cell: ({ row }) => <div className="text-center">{row.original.modifiedOn}</div>,
      // size: 120,
    },
    {
      id: "actions",
      cell: ({ row }) => (
        <div className="flex items-center justify-end gap-3">
          <EditCustomerBranchButton
            customerId={customerId!}
            branches={row.original}
            onBranchUpdated={onBranchUpdated}
          />
          <DeleteCustomerBranchButton
            customerId={customerId!}
            branch={row.original}
            onBranchDeleted={onBranchUpdated}
          />
        </div>
      ),
      // size: 50,
    },
  ]

  return columns
}
