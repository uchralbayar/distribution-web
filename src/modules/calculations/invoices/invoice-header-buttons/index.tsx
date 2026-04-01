import { InvoiceDetailResponse as ShippingInvoiceResponse } from "../invoice-detail/invoice-schema"
import InvoiceApprovedButton from "./approve-button/InvoiceApprovedButton"
import CancelInvoiceApprovedButton from "./cancel-approved-button/CancelInvoiceApprovedButton"
import CancelInvoiceReturnButton from "./cancel-return-button/CancelInvoiceReturnButton"
import InvoiceReturnButton from "./return-button/InvoiceReturnButton"
import React from "react"

interface IProps {
  invoice: ShippingInvoiceResponse
  onChanged: () => void
}

const InvoiceHeaderButtons: React.FC<IProps> = ({ invoice, onChanged }) => {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:justify-end">
      {invoice.status.id < 2 || invoice.status.id == 3 ? (
        <InvoiceApprovedButton
          invoiceId={invoice.id}
          disabled={invoice.status.id != 1 && invoice.status.id != 3}
          onInvoiceChanged={onChanged}
        />
      ) : (
        <CancelInvoiceApprovedButton
          invoiceId={invoice.id}
          disabled={invoice.status.id != 2}
          onInvoiceChanged={onChanged}
        />
      )}
      {invoice.status.id < 3 ? (
        <InvoiceReturnButton
          invoiceId={invoice.id}
          disabled={invoice.status.id != 1 && invoice.status.id != 2}
          onInvoiceChanged={onChanged}
        />
      ) : (
        <CancelInvoiceReturnButton
          invoiceId={invoice.id}
          disabled={invoice.status.id != 3}
          onInvoiceChanged={onChanged}
        />
      )}
    </div>
  )
}

export default InvoiceHeaderButtons
