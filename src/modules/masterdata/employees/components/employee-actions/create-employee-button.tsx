import { CreateEmployeeSheet } from "./dialogs/create-employee-sheet"
import { CreateButton } from "@/shared/buttons/create-button"
import React, { useState } from "react"

type Props = {
  onSaved?: () => void
}

export function CreateEmployeeButton({ onSaved }: Props) {
  const [open, setOpen] = useState<boolean>(false)
  const [pending, setPending] = useState(false)

  return (
    <CreateEmployeeSheet
      open={open}
      onOpenChange={setOpen}
      onPendingChange={setPending}
      onSaved={() => {
        onSaved?.()
        setOpen(false)
      }}
    >
      <CreateButton text="Шинэ ажилтан бүртгэх" disabled={pending} />
    </CreateEmployeeSheet>
  )
}
