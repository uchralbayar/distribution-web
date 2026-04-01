import { CreateStorageSheet } from "./dialogs/create-storage-sheet"
import { CreateButton } from "@/shared/buttons/create-button"
import React, { useState } from "react"

type Props = {
  onSaved?: () => void
}

export function CreateStorageButton({ onSaved }: Props) {
  const [open, setOpen] = useState<boolean>(false)
  const [pending, setPending] = useState(false)

  return (
    <CreateStorageSheet
      open={open}
      onOpenChange={setOpen}
      onPendingChange={setPending}
      onSaved={() => {
        onSaved?.()
        setOpen(false)
      }}
    >
      <CreateButton text="Шинэ байршил бүртгэх" disabled={pending} />
    </CreateStorageSheet>
  )
}
