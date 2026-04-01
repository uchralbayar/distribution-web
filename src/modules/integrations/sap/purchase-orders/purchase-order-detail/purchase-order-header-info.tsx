import { PurchaseOrderDetailResponse } from "./purchase-order-detail-schema"
import DetailHeaderInfo from "@/components/detail-header-info/detail-header-info"
import DetailHeaderInfoField from "@/components/detail-header-info/detail-header-info-field"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { CaretDownIcon, CaretUpIcon } from "@radix-ui/react-icons"
import React from "react"

interface IProps {
  data: PurchaseOrderDetailResponse
}

export const PurchaseOrderHeaderInfo: React.FC<IProps> = ({ data }) => {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="space-y-3">
      <DetailHeaderInfo>
        <DetailHeaderInfoField id="number" label="Худалдан авалтын захиалгын дугаар" value={data.number} />
        <DetailHeaderInfoField id="date" label="Огноо" value={data.date} />
        <DetailHeaderInfoField
          id="storage"
          label="Байршил"
          value={`${data.storageCode} - ${data.storageName}`}
        />
        <DetailHeaderInfoField
          id="fromStorage"
          label="Бэлтгэх байршил"
          value={`${data.fromStorageCode} - ${data.fromStorageName}`}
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
            id="priceRetrieveStatus"
            label="Үнэ татах төлөв"
            value={data.priceRetrieve?.status.description ?? ""}
          />
          <DetailHeaderInfoField id="sapNumber" label="SAP дугаар" value={data.sapNumber} />
          <DetailHeaderInfoField id="sendStatus" label="Илгээх төлөв" value={data.sendStatus.description} />
          <DetailHeaderInfoField id="sendError" label="Илгээхэд гарсан алдаа" value={data.sendError} />
          <DetailHeaderInfoField
            id="retrieveStatus"
            label="Татах төлөв"
            value={data.retrieveStatus?.description ?? ""}
          />
          <DetailHeaderInfoField
            id="retrieveError"
            label="Татахад гарсан алдаа"
            value={data.retrieveError ?? ""}
          />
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
