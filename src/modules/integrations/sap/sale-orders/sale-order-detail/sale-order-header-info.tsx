import { SaleOrderDetailResponse } from "./sale-order-detail-schema"
import DetailHeaderInfo from "@/components/detail-header-info/detail-header-info"
import DetailHeaderInfoField from "@/components/detail-header-info/detail-header-info-field"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { CaretDownIcon, CaretUpIcon } from "@radix-ui/react-icons"
import React from "react"

interface IProps {
  data: SaleOrderDetailResponse
}

export const SapSaleOrderHeaderInfo: React.FC<IProps> = ({ data }) => {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="space-y-3">
      <DetailHeaderInfo>
        <DetailHeaderInfoField id="number" label="Борлуулалтын захиалгын дугаар" value={data.number} />
        <DetailHeaderInfoField id="date" label="Огноо" value={data.date} />
        <DetailHeaderInfoField
          id="storage"
          label="Байршил"
          value={`${data.storageCode} - ${data.storageName}`}
        />
        <DetailHeaderInfoField
          id="customer"
          label="Харилцагч"
          value={`${data.customerCode} - ${data.customerName}`}
        />
      </DetailHeaderInfo>
      <CollapsibleContent>
        <DetailHeaderInfo>
          <DetailHeaderInfoField
            id="vendor"
            label="Бэлтгэн нийлүүлэгч"
            value={data.vendorId ? `${data.vendorCode} - ${data.vendorName}` : "-"}
          />
          <DetailHeaderInfoField id="orderNumber" label="Захиалгын дугаар" value={data.orderNumber} />
          <DetailHeaderInfoField
            id="orderCreatedByStorage"
            label="Захиалгын үүсгэсэн байршил"
            value={`${data.orderCreatedByStorageCode} - ${data.orderCreatedByStorageName}`}
          />
          <DetailHeaderInfoField id="sapNumber" label="SAP дугаар" value={data.sapNumber} />
          <DetailHeaderInfoField id="sendStatus" label="Илгээх төлөв" value={data.sendStatus.description} />
          <DetailHeaderInfoField id="sendError" label="Илгээхэд гарсан алдаа" value={data.sendError} />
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
