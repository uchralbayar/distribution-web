import { OrderResponse } from "./order-schema"
import DetailHeaderInfo from "@/components/detail-header-info/detail-header-info"
import DetailHeaderInfoField from "@/components/detail-header-info/detail-header-info-field"
import { ProgressBar } from "@/components/progress-bar"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { CaretDownIcon, CaretUpIcon } from "@radix-ui/react-icons"
import { Label } from "@radix-ui/react-label"
import React from "react"

interface IProps {
  data: OrderResponse
}

const OrderHeaderInfo: React.FC<IProps> = ({ data }) => {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="space-y-3">
      <DetailHeaderInfo>
        <DetailHeaderInfoField id="number" label="Захиалгын дугаар" value={data.number} />
        <DetailHeaderInfoField id="date" label="Огноо" value={data.date} />
        <DetailHeaderInfoField id="type" label="Төрөл" value={data.type.description} />
        <DetailHeaderInfoField id="priority" label="Чухалын зэрэг" value={data.priority.description} />
      </DetailHeaderInfo>
      <CollapsibleContent>
        <DetailHeaderInfo>
          <DetailHeaderInfoField
            id="customerName"
            label="Харилцагч"
            value={data.customerCode ? `${data.customerCode} - ${data.customerName}` : data.customerName}
          />
          <DetailHeaderInfoField id="customerPhones" label="Утас" value={data.customerPhones.toString()} />
          <DetailHeaderInfoField
            id="customerAddress"
            label="Хаяг"
            value={data.customerAddressDescription}
          />
          <DetailHeaderInfoField id="customerNote" label="Тэмдэглэл" value={data.customerNote ?? ""} />
          <DetailHeaderInfoField id="resource1" label="Нөөц талбар 1" value={data.resource1 ?? ""} />
          <DetailHeaderInfoField id="resource2" label="Нөөц талбар 2" value={data.resource2 ?? ""} />
          <DetailHeaderInfoField id="resource3" label="Нөөц талбар 3" value={data.resource3 ?? ""} />
          <DetailHeaderInfoField id="externalId" label="External ID" value={data.externalId ?? ""} />
          <div className="grid gap-1.5">
            <Label htmlFor="preparationProgress" className="pl-3 text-sm font-semibold">
              Бараа бэлтгэх процесс
            </Label>
            <ProgressBar value={(data.preparationProgress ?? 0) * 100} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="preparationProgress" className="pl-3 text-sm font-semibold">
              Хүргэлтийн процесс
            </Label>
            <ProgressBar value={(data.deliveryProgress ?? 0) * 100} />
          </div>
          <DetailHeaderInfoField id="status" label="Төлөв" value={data.status.description} />
          <DetailHeaderInfoField
            id="createdByStorageName"
            label="Үүсгэсэн байршил"
            value={`${data.createdByStorageCode} - ${data.createdByStorageName}`}
          />
          <DetailHeaderInfoField id="createdBy" label="Үүсгэсэн хэрэглэгч" value={data.createdBy} />
          <DetailHeaderInfoField id="createdOn" label="Үүсгэсэн огноо" value={data.createdOn} />
          <DetailHeaderInfoField id="modifiedBy" label="Зассан хэрэглэгч" value={data.modifiedBy ?? ""} />
          <DetailHeaderInfoField id="modifiedOn" label="Зассан огноо" value={data.modifiedOn ?? ""} />
        </DetailHeaderInfo>
      </CollapsibleContent>
      <CollapsibleTrigger asChild>
        <div className="flex justify-center">
          <Button variant="secondary" size="sm" className="h-5 w-full">
            {isOpen ? <CaretUpIcon /> : <CaretDownIcon />}
          </Button>
        </div>
      </CollapsibleTrigger>
    </Collapsible>
  )
}

export default OrderHeaderInfo
