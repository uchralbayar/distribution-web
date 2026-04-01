import CancelWarehouseAllocatedButton from "./CancelWarehouseAllocatedButton"
import ToWarehouseAllocatedButton from "./ToWarehouseAllocatedButton"
import { IRefundResponse } from "@/features/refunds/types/Responses/IRefundResponse"
import React from "react"

interface IProps {
  refund: IRefundResponse
  onChanged: () => void
}

const RefundHeaderButtons: React.FC<IProps> = ({ refund, onChanged }) => {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:justify-end">
      {refund.status.id == 0 ? (
        <ToWarehouseAllocatedButton
          refundId={refund.id}
          disabled={refund.status.id != 0}
          onRefundChanged={onChanged}
        />
      ) : (
        <CancelWarehouseAllocatedButton
          refundId={refund.id}
          disabled={refund.status.id != 1}
          onRefundChanged={onChanged}
        />
      )}
    </div>
  )
}

export default RefundHeaderButtons
