import { DivisionConstants } from "../../constants"
import { CreateDivisionSheet } from "../create-division-sheet"
import { CreateButton } from "@/shared/buttons/create-button"
import React, { useState } from "react"

type Props = { onSuccess?: () => void }

export function CreateDivisionButton({ onSuccess }: Props) {
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)

  return (
    <CreateDivisionSheet
      open={open}
      onOpenChange={setOpen}
      onPendingChange={setPending}
      onSuccess={() => {
        onSuccess?.()
        setOpen(false)
      }}
    >
      <CreateButton text={DivisionConstants.texts.create.trigger} isPending={pending} />
    </CreateDivisionSheet>
  )
}
