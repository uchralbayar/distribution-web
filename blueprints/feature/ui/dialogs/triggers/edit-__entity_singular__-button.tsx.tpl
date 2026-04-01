import { Edit__Entity__Sheet } from "../edit-__entity_singular__-sheet"
import { EditButton } from "@/shared/buttons/edit-button"
import React, { useState } from "react"

type Props = {
  id: string
  onSuccess?: () => void
}

export function Edit__Entity__Button({ id, onSuccess }: Props) {
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)

  return (
    <Edit__Entity__Sheet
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
    </Edit__Entity__Sheet>
  )
}

