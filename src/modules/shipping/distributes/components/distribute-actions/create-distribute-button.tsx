import { CreateDistributeSheet } from "./dialogs/create-distribute-sheet"
import { CreateButton } from "@/shared/buttons/create-button"
import React, { useState } from "react"

type Props = {
  onSaved?: () => void
}

export function CreateDistributeButton({ onSaved }: Props) {
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)

  return (
    <CreateDistributeSheet
      open={open}
      onOpenChange={setOpen}
      onPendingChange={setPending}
      onSaved={() => {
        onSaved?.()
        setOpen(false)
      }}
    >
      <CreateButton text="Шинэ түгээлт үүсгэх" isPending={pending} />
    </CreateDistributeSheet>
  )
}
