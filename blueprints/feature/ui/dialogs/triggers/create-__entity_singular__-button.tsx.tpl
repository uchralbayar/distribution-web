import { __Entity__Constants } from "../../constants"
import { Create__Entity__Sheet } from "../create-__entity_singular__-sheet"
import { CreateButton } from "@/shared/buttons/create-button"
import React, { useState } from "react"

type Props = { onSuccess?: () => void }

export function Create__Entity__Button({ onSuccess }: Props) {
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)

  return (
    <Create__Entity__Sheet
      open={open}
      onOpenChange={setOpen}
      onPendingChange={setPending}
      onSuccess={() => {
        onSuccess?.()
        setOpen(false)
      }}
    >
      <CreateButton text={__Entity__Constants.texts.create.trigger} isPending={pending} />
    </Create__Entity__Sheet>
  )
}

