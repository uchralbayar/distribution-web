import { CreateBarcodeSheet } from "./dialogs/create-barcode-sheet"
import { CreateButton } from "@/shared/buttons/create-button"
import React, { useState } from "react"

type Props = {
  onSaved?: () => void
}

export function CreateBarcodeButton({ onSaved }: Props) {
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)

  return (
    <CreateBarcodeSheet
      open={open}
      onOpenChange={setOpen}
      onPendingChange={setPending}
      onSaved={() => {
        onSaved?.()
        setOpen(false)
      }}
    >
      <CreateButton text="Шинэ баркод үүсгэх" isPending={pending} />
    </CreateBarcodeSheet>
  )
}

