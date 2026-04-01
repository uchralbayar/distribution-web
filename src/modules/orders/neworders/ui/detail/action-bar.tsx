import { EditOrderButton } from "../dialogs/triggers/edit-order-button"
import React from "react"

type Props = {
  id: string
  type: string
}

export function OrderActionBar({ id, type }: Props) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:justify-end">
      <EditOrderButton id={id} type={type} />
    </div>
  )
}
