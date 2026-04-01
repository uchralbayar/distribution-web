import { TransportConstants } from "../../constants"
import { CreateTransportSheet } from "../create-transport-sheet"
import { CreateButton } from "@/shared/buttons/create-button"
import React, { useState } from "react"

type Props = { onSuccess?: () => void }

export function CreateTransportButton({ onSuccess }: Props) {
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)

  return (
    <CreateTransportSheet
      open={open}
      onOpenChange={setOpen}
      onPendingChange={setPending}
      onSuccess={() => {
        onSuccess?.()
        setOpen(false)
      }}
    >
      <CreateButton text={TransportConstants.texts.create.trigger} isPending={pending} />
    </CreateTransportSheet>
  )
}
