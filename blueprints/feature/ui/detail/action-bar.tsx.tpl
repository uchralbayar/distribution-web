import { Edit__Entity__Button } from "../dialogs/triggers/edit-__entity_singular__-button"
import React from "react"

type Props = { id: string }

export function __Entity__ActionBar({ id }: Props) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:justify-end">
      <Edit__Entity__Button id={id} />
    </div>
  )
}

