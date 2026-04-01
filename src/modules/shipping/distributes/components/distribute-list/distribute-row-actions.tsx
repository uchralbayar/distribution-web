import { DeleteDistributeDialog } from "../distribute-actions/dialogs/delete-distribute-dialog"
import { EditDistributeSheet } from "../distribute-actions/dialogs/edit-distribute-sheet"
import { DistributeResponse } from "./distribute-schema"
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
import { useMenuActionState } from "@/shared/hooks/useMenuActionState"
import { DotsHorizontalIcon } from "@radix-ui/react-icons"
import { EyeIcon } from "lucide-react"
import Link from "next/link"

type Props = {
  distribute: DistributeResponse
  onChanged: () => void
}

export function DistributeRowActions({ distribute, onChanged }: Props) {
  const {
    open,
    pending,
    handleMenuOpenChange,
    handleSelect,
    handleOpenChange,
    handlePendingChange,
    handleChange,
  } = useMenuActionState<"edit" | "delete">({ onChange: onChanged })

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
          <Link href={`/distributes/${distribute.id}`}>
            <DropdownMenuItem>
              <EyeIcon className="mr-2 h-5 w-5" />
              <span>Дэлгэрэнгүй</span>
            </DropdownMenuItem>
          </Link>
          <DropdownMenuItem
            onSelect={() => handleSelect("edit")}
            disabled={pending.edit || distribute.status.id > 0}
          >
            <EditButtonContent isPending={pending.edit} />
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onSelect={() => handleSelect("delete")}
            disabled={pending.delete || distribute.status.id > 0}
          >
            <DeleteButtonContent isPending={pending.delete} />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <EditDistributeSheet
        id={distribute.id}
        open={open.edit}
        onOpenChange={(v) => handleOpenChange("edit", v)}
        onPendingChange={(v) => handlePendingChange("edit", v)}
        onSaved={handleChange}
      />

      <DeleteDistributeDialog
        id={distribute.id}
        text={distribute.number}
        open={open.delete}
        onOpenChange={(v) => handleOpenChange("delete", v)}
        onPendingChange={(v) => handlePendingChange("delete", v)}
        onDeleted={handleChange}
      />
    </>
  )
}
