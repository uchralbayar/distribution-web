import { MessageResponse } from "../../data/contracts/MessageResponse"
import { ContentViewDialog } from "../dialogs/content-view-dialog"
import { ReprocessMessageDialog } from "../dialogs/reprocess-message-dialog"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { RestoreButtonContent } from "@/shared/buttons/contents/restore-button-content"
import { useMenuActionState } from "@/shared/hooks/useMenuActionState"
import { DotsHorizontalIcon } from "@radix-ui/react-icons"
import { EyeIcon } from "lucide-react"

type Props = {
  entity: MessageResponse
  module: number
  isInbox: boolean
}

export function RowActions({ entity, module, isInbox }: Props) {
  const {
    open,
    pending,
    handleMenuOpenChange,
    handleSelect,
    handleOpenChange,
    handlePendingChange,
    handleChange,
  } = useMenuActionState<"content" | "reprocess">()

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
          <DropdownMenuItem onSelect={() => handleSelect("content")}>
            <EyeIcon className="mr-2 h-5 w-5" />
            <span>View Content</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => handleSelect("reprocess")} disabled={pending.reprocess}>
            <RestoreButtonContent text="Дахин ажлуулах" isPending={pending.reprocess} />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ContentViewDialog
        content={entity.content}
        open={open.content}
        onOpenChange={(v) => handleOpenChange("content", v)}
      />

      <ReprocessMessageDialog
        id={entity.id}
        module={module}
        isInbox={isInbox}
        open={open.reprocess}
        onOpenChange={(v) => handleOpenChange("reprocess", v)}
        onPendingChange={(v) => handlePendingChange("reprocess", v)}
        onSuccess={handleChange}
      />
    </>
  )
}
