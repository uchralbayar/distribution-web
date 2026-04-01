"use client"

import { IRefundResponse } from "../../types/Responses/IRefundResponse"
import RefundHeaderInfo from "./refund-header-info/refund-header-info"
import RefundHeaderInfoField from "./refund-header-info/refund-header-info-field"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { CaretDownIcon, CaretUpIcon } from "@radix-ui/react-icons"
import React from "react"

interface IProps {
  refund: IRefundResponse
}

const RefundHeader: React.FC<IProps> = ({ refund }) => {
  const [isOpen, setIsOpen] = React.useState(false)
  return (
    <div className="grid gap-5">
      <Collapsible open={isOpen} onOpenChange={setIsOpen} className="space-y-3">
        <RefundHeaderInfo>
          <RefundHeaderInfoField id="date" label="Огноо" value={refund.date} />
          <RefundHeaderInfoField id="name" label="Харилцагчийн нэр" value={refund.name} />
          <RefundHeaderInfoField id="type" label="Хаяг" value={refund.address} />
          <RefundHeaderInfoField id="phones" label="Утас" value={refund.phones.toString()} />
        </RefundHeaderInfo>
        <CollapsibleContent>
          <RefundHeaderInfo>
            <RefundHeaderInfoField id="note" label="Тэмдэглэл" value={refund.note} />
            <RefundHeaderInfoField id="createdBy" label="Үүсгэсэн хэрэглэгч" value={refund.createdBy} />
            <RefundHeaderInfoField id="createdAt" label="Үүсгэсэн огноо" value={refund.createdAt} />
            <RefundHeaderInfoField id="updatedBy" label="Зассан хэрэглэгч" value={refund.updatedBy} />
            <RefundHeaderInfoField id="updatedAt" label="Зассан огноо" value={refund.updatedAt} />
          </RefundHeaderInfo>
        </CollapsibleContent>
        <CollapsibleTrigger asChild>
          <div className="flex justify-center">
            <Button variant="outline" size="sm" className="w-full space-x-3 font-normal">
              {isOpen ? <CaretUpIcon className="h-5 w-5" /> : <CaretDownIcon className="h-5 w-5" />}
              <span>{isOpen ? "Бага мэдээлэл харуулах" : "Илүү их мэдээлэл харуулах..."}</span>
            </Button>
          </div>
        </CollapsibleTrigger>
      </Collapsible>
    </div>
  )
}

export default RefundHeader
