import { OutboundDeliveriesDetailResponse } from "./outbound-deliveries-detail-schema"
import DetailHeaderInfo from "@/components/detail-header-info/detail-header-info"
import DetailHeaderInfoField from "@/components/detail-header-info/detail-header-info-field"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { CaretDownIcon, CaretUpIcon } from "@radix-ui/react-icons"
import React from "react"

interface IProps {
  data: OutboundDeliveriesDetailResponse
}

export const OutboundDeliveriesHeaderInfo: React.FC<IProps> = ({ data }) => {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="space-y-3">
      <DetailHeaderInfo>
        <DetailHeaderInfoField
          id="number"
          label="Компани хоорондын худалдан авалтын захиалгын дугаар"
          value={data.number}
        />
        <DetailHeaderInfoField id="date" label="Огноо" value={data.date} />
        <DetailHeaderInfoField
          id="outcomeStorage"
          label="Байршил"
          value={`${data.storageCode} - ${data.storageName}`}
        />
        <DetailHeaderInfoField
          id="incomeStorage"
          label="Хүлээн авах байршил"
          value={`${data.recieveStorageCode} - ${data.recieveStorageName}`}
        />
      </DetailHeaderInfo>
      <CollapsibleContent>
        <DetailHeaderInfo>
          <DetailHeaderInfoField
            id="vendor"
            label="Бэлтгэн нийлүүлэгч"
            value={data.vendorId ? `${data.vendorCode} - ${data.vendorName}` : "-"}
          />
          <DetailHeaderInfoField
            id="purchaseOrder"
            label="Худалдан авалтын захиалгын дугаар"
            value={data.purchaseOrderNumber ?? "-"}
          />
          <DetailHeaderInfoField
            id="outcomeSendToSapStatus"
            label="Илгээх (SAP)"
            value={data.sendToSap.status.description ?? "-"}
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
