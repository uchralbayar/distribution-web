import { EditAddressOrderSheet } from "../edit-address-order-sheet"
import { EditChannelOrderSheet } from "../edit-channel-order-sheet"
import { EditMovementOrderSheet } from "../edit-movement-order-sheet"
import { EditButton } from "@/shared/buttons/edit-button"
import React, { useState } from "react"

type Props = {
  id: string
  type: string
  onSuccess?: () => void
}

export function EditOrderButton({ id, type, onSuccess }: Props) {
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)

  return (
    <>
      <EditButton isPending={pending} onClick={() => setOpen(true)} />
      <EditAddressOrderSheet
        id={id}
        open={open && type === "Address"}
        onOpenChange={setOpen}
        onPendingChange={setPending}
        onSuccess={() => {
          onSuccess?.()
          setOpen(false)
        }}
      />
      <EditChannelOrderSheet
        id={id}
        open={open && type === "Channel"}
        onOpenChange={setOpen}
        onPendingChange={setPending}
        onSuccess={() => {
          onSuccess?.()
          setOpen(false)
        }}
      />
      <EditMovementOrderSheet
        id={id}
        open={open && type === "Movement"}
        onOpenChange={setOpen}
        onPendingChange={setPending}
        onSuccess={() => {
          onSuccess?.()
          setOpen(false)
        }}
      />
    </>
  )
}
