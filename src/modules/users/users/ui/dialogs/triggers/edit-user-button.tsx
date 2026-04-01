import { EditUserSheet } from "../edit-user-sheet"
import { EditButton } from "@/shared/buttons/edit-button"
import React, { useState } from "react"

type Props = {
  id: string
  onSuccess?: () => void
}

export function EditUserButton({ id, onSuccess }: Props) {
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)

  return (
    <EditUserSheet
      id={id}
      open={open}
      onOpenChange={setOpen}
      onPendingChange={setPending}
      onSuccess={() => {
        onSuccess?.()
        setOpen(false)
      }}
    >
      <EditButton isPending={pending} />
    </EditUserSheet>
  )
}
