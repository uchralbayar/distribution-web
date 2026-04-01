import { CalculationResponse } from "../calculation-detail/calculation-schema"
import CancelCalculationCompletedButton from "./cancel-completed-button/CancelCalculationCompletedButton"
import CancelCalculationGenerateButton from "./cancel-generate-button/CancelCalculationGenerateButton"
import CancelCalculationSentButton from "./cancel-sent-button/CancelCalculationSentButton"
import CompleteCalculationButton from "./complete-button/CompleteCalculationButton"
import CalculationGenerateButton from "./generate-button/CalculationGenerateButton"
import CalculationSendButton from "./send-button/CalculationSendButton"
import React from "react"

interface IProps {
  calculation: CalculationResponse
  onChanged: () => void
}

const CalculationHeaderButtons: React.FC<IProps> = ({ calculation, onChanged }) => {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:justify-end">
      {calculation.status.id < 1 ? (
        <CalculationGenerateButton
          calculationId={calculation.id}
          disabled={calculation.status.id != 0}
          onCalculationChanged={onChanged}
        />
      ) : (
        <CancelCalculationGenerateButton
          calculationId={calculation.id}
          disabled={calculation.status.id != 1}
          onCalculationChanged={onChanged}
        />
      )}
      {calculation.status.id < 2 ? (
        <CalculationSendButton
          calculationId={calculation.id}
          disabled={calculation.status.id != 1}
          onCalculationChanged={onChanged}
        />
      ) : (
        <CancelCalculationSentButton
          calculationId={calculation.id}
          disabled={calculation.status.id != 2}
          onCalculationChanged={onChanged}
        />
      )}
      {calculation.status.id < 3 ? (
        <CompleteCalculationButton
          calculationId={calculation.id}
          disabled={calculation.status.id != 2}
          onCalculationChanged={onChanged}
        />
      ) : (
        <CancelCalculationCompletedButton
          calculationId={calculation.id}
          disabled={calculation.status.id != 3}
          onCalculationChanged={onChanged}
        />
      )}
    </div>
  )
}

export default CalculationHeaderButtons
