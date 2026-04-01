import { __Entity__SummaryResponse } from "../../data/contracts/__Entity__SummaryResponse"
import { Delete__Entity__Dialog } from "../dialogs/delete-__entity_singular__-dialog"
import { Edit__Entity__Sheet } from "../dialogs/edit-__entity_singular__-sheet"
import { Restore__Entity__Dialog } from "../dialogs/restore-__entity_singular__-dialog"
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

type Props = { entity: __Entity__SummaryResponse }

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
          <DropdownMenuItem onSelect={() => handleSelect("delete")} disabled={entity.isDeleted || pending.delete}>
            <DeleteButtonContent isPending={pending.delete} />
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => handleSelect("restore")} disabled={!entity.isDeleted || pending.restore}>
            <RestoreButtonContent isPending={pending.restore} />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Edit__Entity__Sheet
        id={entity.id}
        open={open.edit}
        onOpenChange={(v) => handleOpenChange("edit", v)}
        onPendingChange={(v) => handlePendingChange("edit", v)}
        onSuccess={handleChange}
      />

      <Delete__Entity__Dialog
        id={entity.id}
        highlight={entity.name}
        open={open.delete}
        onOpenChange={(v) => handleOpenChange("delete", v)}
        onPendingChange={(v) => handlePendingChange("delete", v)}
        onSuccess={handleChange}
      />

      <Restore__Entity__Dialog
        id={entity.id}
        highlight={entity.name}
        open={open.restore}
        onOpenChange={(v) => handleOpenChange("restore", v)}
        onPendingChange={(v) => handlePendingChange("restore", v)}
        onSuccess={handleChange}
      />
    </>
  )}

