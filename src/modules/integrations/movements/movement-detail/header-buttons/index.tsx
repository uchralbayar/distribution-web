import { MovementDetailResponse } from "../movement-detail-schema"
import { DifferenceToResolvedButton } from "./difference-to-resolved-button/DifferenceToResolvedButton"
import ApproveOrRefuseButton from "./difference-to-resolved-button/approveе-or-refuse-button"
import React from "react"

interface IProps {
  movement: MovementDetailResponse
  onChanged: () => void
}

export const MovementHeaderButtons: React.FC<IProps> = ({ movement, onChanged }) => {
  const { id } = movement.differenceStatus
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:justify-end">
      {(id === 2 || id === 5) && (
        <DifferenceToResolvedButton movementId={movement.id} onChanged={onChanged} />
      )}
      {id === 3 && <ApproveOrRefuseButton movementId={movement.id} onChanged={onChanged} />}
    </div>
  )
}
