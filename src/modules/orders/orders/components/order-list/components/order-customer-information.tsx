import { Flag, MessageCircle, PhoneIcon } from "lucide-react"
import React from "react"

type Props = {
  customerName: string
  customerPhones: string[]
  customerAddress: string
  customerNote?: string | null
}

export const OrderCustomerInformationComponent = ({
  customerName,
  customerPhones,
  customerAddress,
  customerNote,
}: Props) => {
  const preparedPhones = customerPhones.filter((phone) => phone != "")

  return (
    <div className="flex flex-col">
      {/* Хүлээн авагчийн мэдээлэл */}
      <span className="max-w-[318px] truncate font-semibold">{customerName}</span>

      {/* холбоо барих утас */}
      {preparedPhones.length > 0 && (
        <div className="flex items-center gap-2">
          <PhoneIcon className="h-[10px] w-[10px]" />
          <span className="max-w-[300px] truncate">{preparedPhones.join(", ")}</span>
        </div>
      )}

      {/* хүргэлт хийгдэх хаяг */}
      <div className="flex items-center gap-2">
        <Flag className="h-[10px] w-[10px]" />
        <span className="max-w-[300px] truncate italic">{customerAddress}</span>
      </div>

      {/* тэмдэглэл */}
      {customerNote && (
        <div className="flex items-center gap-2">
          <MessageCircle className="h-[10px] w-[10px]" />
          <span className="max-w-[300px] truncate text-xs italic">{customerNote}</span>
        </div>
      )}
    </div>
  )
}
