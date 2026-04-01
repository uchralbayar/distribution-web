import { DistributeResponse } from "../distribute-schema"
import { useToOrCancelReady } from "./useToOrCancelReady"
import { ToOrCancelButton } from "@/shared/buttons/to-or-cancel-button"
import React from "react"

type Props = {
  distribute: DistributeResponse
  onChange?: () => void
}

export function DistributeHeaderButtons({ distribute, onChange }: Props) {
  const ready = useToOrCancelReady(distribute.id, distribute.status.id, onChange)

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:justify-end">
      <ToOrCancelButton
        text="Пакеж хуваарилсан"
        isCancel={ready.isCancel}
        isPending={ready.isPending}
        disabled={ready.disabled}
        onClick={ready.handleSubmit}
      />
    </div>
  )
}
