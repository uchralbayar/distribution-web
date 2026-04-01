import { EditDivisionButton } from "../dialogs/triggers/edit-division-button"
import React from "react"

type Props = { id: string }

export function DivisionActionBar({ id }: Props) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:justify-end">
      <EditDivisionButton id={id} />
    </div>
  )
}
