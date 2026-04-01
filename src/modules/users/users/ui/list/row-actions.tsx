import { UserSummaryResponse } from "../../data/contracts/UserSummaryResponse"
import { CreateOtpDialog } from "../dialogs/create-otp-dialog"
import { DeleteUserDialog } from "../dialogs/delete-user-dialog"
import { EditUserSheet } from "../dialogs/edit-user-sheet"
import { RestoreUserDialog } from "../dialogs/restore-user-dialog"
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
import { KeyIcon, Loader2 } from "lucide-react"

type Props = { entity: UserSummaryResponse }

export function RowActions({ entity }: Props) {
  const {
    open,
    pending,
    handleMenuOpenChange,
    handleSelect,
    handleOpenChange,
    handlePendingChange,
    handleChange,
  } = useMenuActionState<"edit" | "delete" | "restore" | "createotp">()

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
          <DropdownMenuItem
            onSelect={() => handleSelect("createotp")}
            disabled={entity.isDeleted || pending.createotp}
          >
            {pending.createotp ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <KeyIcon className="mr-2 h-5 w-5" />
            )}
            <span>OTP үүсгэх</span>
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

      <EditUserSheet
        id={entity.id}
        open={open.edit}
        onOpenChange={(v) => handleOpenChange("edit", v)}
        onPendingChange={(v) => handlePendingChange("edit", v)}
        onSuccess={handleChange}
      />

      <DeleteUserDialog
        id={entity.id}
        highlight={entity.name}
        open={open.delete}
        onOpenChange={(v) => handleOpenChange("delete", v)}
        onPendingChange={(v) => handlePendingChange("delete", v)}
        onSuccess={handleChange}
      />

      <RestoreUserDialog
        id={entity.id}
        highlight={entity.name}
        open={open.restore}
        onOpenChange={(v) => handleOpenChange("restore", v)}
        onPendingChange={(v) => handlePendingChange("restore", v)}
        onSuccess={handleChange}
      />

      <CreateOtpDialog
        id={entity.id}
        highlight={entity.name}
        open={open.createotp}
        onOpenChange={(v) => handleOpenChange("createotp", v)}
        onPendingChange={(v) => handlePendingChange("createotp", v)}
        onSuccess={handleChange}
      />
    </>
  )
}
