import DeleteOrderSheet from "../order-actions/dialogs/delete-order-sheet"
import { EditAddressOrderSheet } from "../order-actions/dialogs/edit-address-order-sheet"
import { EditChannelOrderSheet } from "../order-actions/dialogs/edit-channel-order-sheet"
import { EditMovementOrderSheet } from "../order-actions/dialogs/edit-movement-order-sheet"
import RestoreOrderDialog from "../order-actions/dialogs/restore-order-dialog"
import { OrderSchema } from "./order-schema"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { EditButtonContent } from "@/shared/buttons/contents/edit-button-content"
import { DotsHorizontalIcon } from "@radix-ui/react-icons"
import { Row } from "@tanstack/react-table"
import { Edit, EyeIcon, Trash2 } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

interface IProps<TData> {
  row: Row<TData>
  onChanged: () => void
}

export function RowActions<TData>({ row, onChanged }: IProps<TData>) {
  const order = OrderSchema.parse(row.original)
  const [openMenu, setOpenMenu] = useState<boolean>(false)
  const [openDelete, setOpenDelete] = useState<boolean>(false)
  const [openEdit, setOpenEdit] = useState<boolean>(false)
  const [editing, setEditing] = useState<boolean>(false)

  if (order.isDeleted) {
    return <RestoreOrderDialog orderId={order.id} boldText={order.number} onRestored={onChanged} />
  }

  return (
    <>
      <DropdownMenu open={openMenu} onOpenChange={setOpenMenu}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="flex h-8 w-8 p-0 data-[state=open]:bg-muted">
            <DotsHorizontalIcon className="h-4 w-4" />
            <span className="sr-only">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[200px]">
          <Link href={`/orders/${order.id}`}>
            <DropdownMenuItem>
              <EyeIcon className="mr-2 h-5 w-5" />
              <span>Дэлгэрэнгүй</span>
            </DropdownMenuItem>
          </Link>
          <Link href={`/goods-issues?search_term=${order.number}`}>
            <DropdownMenuItem>
              <EyeIcon className="mr-2 h-5 w-5" />
              <span>Бараа гаргалтын жагсаалт</span>
            </DropdownMenuItem>
          </Link>
          <Link href={`/packages?search_term=${order.number}`}>
            <DropdownMenuItem>
              <EyeIcon className="mr-2 h-5 w-5" />
              <span>Пакежийн жагсаалт</span>
            </DropdownMenuItem>
          </Link>
          <DropdownMenuSeparator />
          {/* edit */}
          <DropdownMenuItem
            onSelect={(e) => {
              e.preventDefault()
              setOpenMenu(false)
              setOpenEdit(true)
            }}
            disabled={order.status.id > 1}
          >
            <EditButtonContent isPending={editing} />
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onSelect={(e) => {
              setTimeout(() => setOpenDelete(true), 50)
            }}
          >
            <Trash2 className="mr-2 h-5 w-5" />
            <span>Устгах</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DeleteOrderSheet
        orderId={order.id}
        orderNumber={order.number}
        open={openDelete}
        onOpenChange={setOpenDelete}
        onDeleted={onChanged}
      />

      {order.type.name == "Address" ? (
        <EditAddressOrderSheet
          id={order.id}
          open={openEdit}
          onOpenChange={setOpenEdit}
          onPendingChange={setEditing}
          onSaved={() => {
            setOpenEdit(false)
            onChanged?.()
          }}
        />
      ) : order.type.name == "Channel" ? (
        <EditChannelOrderSheet
          id={order.id}
          open={openEdit}
          onOpenChange={setOpenEdit}
          onPendingChange={setEditing}
          onSaved={() => {
            setOpenEdit(false)
            onChanged?.()
          }}
        />
      ) : order.type.name == "Movement" ? (
        <EditMovementOrderSheet
          id={order.id}
          open={openEdit}
          onOpenChange={setOpenEdit}
          onPendingChange={setEditing}
          onSaved={() => {
            setOpenEdit(false)
            onChanged?.()
          }}
        />
      ) : null}
    </>
  )
}
