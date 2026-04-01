import { OrderSummaryResponse } from "../../data/contracts/OrderSummaryResponse"
import { DeleteOrderSheet } from "../dialogs/delete-order-sheet"
import { EditAddressOrderSheet } from "../dialogs/edit-address-order-sheet"
import { EditChannelOrderSheet } from "../dialogs/edit-channel-order-sheet"
import { EditMovementOrderSheet } from "../dialogs/edit-movement-order-sheet"
import { RestoreOrderDialog } from "../dialogs/restore-order-dialog"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { DeleteButtonContent } from "@/shared/buttons/contents/delete-button-content"
import { EditButtonContent } from "@/shared/buttons/contents/edit-button-content"
import { RestoreButtonContent } from "@/shared/buttons/contents/restore-button-content"
import { useMenuActionState } from "@/shared/hooks/useMenuActionState"
import { DotsHorizontalIcon } from "@radix-ui/react-icons"

type Props = { entity: OrderSummaryResponse }

export function RowActions({ entity }: Props) {
  const {
    open,
    pending,
    handleMenuOpenChange,
    handleSelect,
    handleOpenChange,
    handlePendingChange,
    handleChange,
  } = useMenuActionState<"edit" | "delete" | "restore">()

  return (
    <>
      <DropdownMenu onOpenChange={handleMenuOpenChange}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="flex h-8 w-8 p-0 data-[state=open]:bg-muted">
            <DotsHorizontalIcon className="h-4 w-4" />
            <span className="sr-only">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[200px]">
          <DropdownMenuItem onSelect={() => handleSelect("edit")} disabled={pending.edit}>
            <EditButtonContent isPending={pending.edit} />
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onSelect={() => handleSelect("delete")}
            disabled={entity.isDeleted || pending.delete}
          >
            <DeleteButtonContent isPending={pending.delete} />
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={() => handleSelect("restore")}
            disabled={!entity.isDeleted || pending.restore}
          >
            <RestoreButtonContent isPending={pending.restore} />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <EditAddressOrderSheet
        id={entity.id}
        open={open.edit && entity.type.name === "Address"}
        onOpenChange={(v) => handleOpenChange("edit", v)}
        onPendingChange={(v) => handlePendingChange("edit", v)}
        onSuccess={handleChange}
      />

      <EditChannelOrderSheet
        id={entity.id}
        open={open.edit && entity.type.name === "Channel"}
        onOpenChange={(v) => handleOpenChange("edit", v)}
        onPendingChange={(v) => handlePendingChange("edit", v)}
        onSuccess={handleChange}
      />

      <EditMovementOrderSheet
        id={entity.id}
        open={open.edit && entity.type.name === "Movement"}
        onOpenChange={(v) => handleOpenChange("edit", v)}
        onPendingChange={(v) => handlePendingChange("edit", v)}
        onSuccess={handleChange}
      />

      <DeleteOrderSheet
        id={entity.id}
        highlight={entity.number}
        open={open.delete}
        onOpenChange={(v) => handleOpenChange("delete", v)}
        onPendingChange={(v) => handlePendingChange("delete", v)}
        onSuccess={handleChange}
      />

      <RestoreOrderDialog
        id={entity.id}
        highlight={entity.number}
        open={open.restore}
        onOpenChange={(v) => handleOpenChange("restore", v)}
        onPendingChange={(v) => handlePendingChange("restore", v)}
        onSuccess={handleChange}
      />
    </>
  )
}
