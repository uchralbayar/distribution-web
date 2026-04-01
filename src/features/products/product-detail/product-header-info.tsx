import { ProductDetailResponse } from "./product-detail-schema"
import DetailHeaderInfo from "@/components/detail-header-info/detail-header-info"
import DetailHeaderInfoField from "@/components/detail-header-info/detail-header-info-field"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { CaretDownIcon, CaretUpIcon } from "@radix-ui/react-icons"
import React from "react"

interface IProps {
  data: ProductDetailResponse
}

const DeliveryHeaderInfo: React.FC<IProps> = ({ data }) => {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="space-y-3">
      <DetailHeaderInfo>
        <DetailHeaderInfoField id="sku" label="Барааны код" value={data.sku} />
        <DetailHeaderInfoField id="name" label="Нэр" value={data.name} />
        <DetailHeaderInfoField id="property1" label="Үзүүлэлт 1" value={data.property1} />
        <DetailHeaderInfoField id="property2" label="Үзүүлэлт 2" value={data.property2} />
      </DetailHeaderInfo>
      <CollapsibleContent>
        <DetailHeaderInfo>
          <DetailHeaderInfoField id="groupName" label="Бүлэг" value={data.groupName} />
          <DetailHeaderInfoField id="categoryName" label="Ангилал" value={data.categoryName} />
          <DetailHeaderInfoField id="brandName" label="Бренд" value={data.brandName} />
          <DetailHeaderInfoField
            id="vendorName"
            label="Харилцагч"
            value={`${data.vendorCode} - ${data.vendorName}`}
          />
          <DetailHeaderInfoField id="height" label="Өндөр" value={data.height} />
          <DetailHeaderInfoField id="length" label="Урт" value={data.length} />
          <DetailHeaderInfoField id="width" label="Өргөн" value={data.width} />
          <DetailHeaderInfoField id="weight" label="Жин" value={data.weight} />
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

export default DeliveryHeaderInfo
