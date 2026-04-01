import { UserConstants } from "../../constants"
import { CreateUserSheet } from "../create-user-sheet"
import { CreateButton } from "@/shared/buttons/create-button"
import React, { useState } from "react"

type Props = { onSuccess?: () => void }

export function CreateUserButton({ onSuccess }: Props) {
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)

  return (
    <CreateUserSheet
      open={open}
      onOpenChange={setOpen}
      onPendingChange={setPending}
      onSuccess={() => {
        onSuccess?.()
        setOpen(false)
      }}
    >
      <CreateButton text={UserConstants.texts.create.trigger} isPending={pending} />
    </CreateUserSheet>
  )
}
