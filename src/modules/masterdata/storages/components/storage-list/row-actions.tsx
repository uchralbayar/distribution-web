import { StorageSummaryResponse } from "../../types/StorageSummaryResponse"
import { DeleteStorageDialog } from "../storage-actions/dialogs/delete-storage-dialog"
import { EditStorageSheet } from "../storage-actions/dialogs/edit-storage-sheet"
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
import { DotsHorizontalIcon } from "@radix-ui/react-icons"
import { useState } from "react"

interface IProps {
  storage: StorageSummaryResponse
  onChanged: () => void
}

export function RowActions({ storage, onChanged }: IProps) {
  const [openMenu, setOpenMenu] = useState<boolean>(false)
  const [openSheet, setOpenSheet] = useState<boolean>(false)
  const [updating, setUpdating] = useState<boolean>(false)
  const [deleting, setDeleting] = useState<boolean>(false)

  return (
    <>
      <DropdownMenu open={openMenu} onOpenChange={setOpenMenu}>
        <DropdownMenuTrigger>
          <Button
            variant="ghost"
            className="flex h-8 w-8 p-0 data-[state=open]:bg-muted"
            onClick={() => setOpenMenu(true)}
          >
            <DotsHorizontalIcon className="h-4 w-4" />
            <span className="sr-only">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[200px]">
          <DropdownMenuItem
            onSelect={(e) => {
              e.preventDefault()
              setOpenMenu(false)
              setOpenSheet(true)
            }}
            disabled={updating}
          >
            <EditButtonContent isPending={updating} />
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DeleteStorageDialog
            id={storage.id}
            text={storage.name}
            onPendingChange={setDeleting}
            onDeleted={onChanged}
          >
            <DropdownMenuItem onSelect={(e) => e.preventDefault()} disabled={deleting}>
              <DeleteButtonContent isPending={deleting} />
            </DropdownMenuItem>
          </DeleteStorageDialog>
        </DropdownMenuContent>
      </DropdownMenu>
      <EditStorageSheet
        id={storage.id}
        open={openSheet}
        onOpenChange={setOpenSheet}
        onPendingChange={setUpdating}
        onSaved={() => {
          setOpenSheet(false)
          onChanged?.()
        }}
      />
    </>
  )
}
