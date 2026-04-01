import { BarcodeDetailResponse } from "./barcode-detail-schema"
import DetailHeaderInfo from "@/components/detail-header-info/detail-header-info"
import DetailHeaderInfoField from "@/components/detail-header-info/detail-header-info-field"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { CaretDownIcon, CaretUpIcon } from "@radix-ui/react-icons"
import React from "react"

interface IProps {
  data: BarcodeDetailResponse
}

const BarcodeHeaderInfo: React.FC<IProps> = ({ data }) => {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="space-y-3">
      <DetailHeaderInfo>
        <DetailHeaderInfoField id="id" label="Баркод" value={data.id} />
        <DetailHeaderInfoField id="name" label="Нэр" value={data.name} />
        <DetailHeaderInfoField id="productSku" label="Барааны код" value={data.productSku} />
        <DetailHeaderInfoField id="productName" label="Барааны нэр" value={data.productName} />
      </DetailHeaderInfo>
      <CollapsibleContent>
        <DetailHeaderInfo>
          <DetailHeaderInfoField id="quantity" label="Тоо хэмжээ" value={data.quantity} />
          <DetailHeaderInfoField id="createdBy" label="Үүсгэсэн хэрэглэгч" value={data.createdBy} />
          <DetailHeaderInfoField id="createdAt" label="Үүсгэсэн огноо" value={data.createdOn} />
          <DetailHeaderInfoField id="updatedBy" label="Зассан хэрэглэгч" value={data.modifiedBy!} />
          <DetailHeaderInfoField id="updatedAt" label="Зассан огноо" value={data.modifiedOn!} />
        </DetailHeaderInfo>
      </CollapsibleContent>
      <CollapsibleTrigger asChild>
        <div className="flex justify-center">
          <Button variant="ghost" size="sm" className="h-5 w-full">
            {isOpen ? <CaretUpIcon /> : <CaretDownIcon />}
          </Button>
        </div>
      </CollapsibleTrigger>
    </Collapsible>
  )
}

export default BarcodeHeaderInfo
