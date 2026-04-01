import { CreateCompanySheet } from "./dialogs/create-company-sheet"
import { CreateButton } from "@/shared/buttons/create-button"
import React, { useState } from "react"

type Props = {
  onSaved?: () => void
}

export function CreateCompanyButton({ onSaved }: Props) {
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)

  return (
    <CreateCompanySheet
      open={open}
      onOpenChange={setOpen}
      onPendingChange={setPending}
      onSaved={() => {
        onSaved?.()
        setOpen(false)
      }}
    >
      <CreateButton text="Шинэ компани үүсгэх" isPending={pending} />
    </CreateCompanySheet>
  )
}
