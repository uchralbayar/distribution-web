import { EditDivisionSheet } from "../edit-division-sheet"
import { EditButton } from "@/shared/buttons/edit-button"
import React, { useState } from "react"

type Props = {
  id: string
  onSuccess?: () => void
}

export function EditDivisionButton({ id, onSuccess }: Props) {
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)

  return (
    <EditDivisionSheet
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
    </EditDivisionSheet>
  )
}
