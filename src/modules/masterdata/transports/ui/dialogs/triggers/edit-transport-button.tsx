import { EditTransportSheet } from "../edit-transport-sheet"
import { EditButton } from "@/shared/buttons/edit-button"
import React, { useState } from "react"

type Props = {
  id: string
  onSuccess?: () => void
}

export function EditTransportButton({ id, onSuccess }: Props) {
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)

  return (
    <EditTransportSheet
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
    </EditTransportSheet>
  )
}
