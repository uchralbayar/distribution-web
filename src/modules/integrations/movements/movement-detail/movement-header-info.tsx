import { MovementDetailResponse } from "./movement-detail-schema"
import DetailHeaderInfo from "@/components/detail-header-info/detail-header-info"
import DetailHeaderInfoField from "@/components/detail-header-info/detail-header-info-field"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { CaretDownIcon, CaretUpIcon } from "@radix-ui/react-icons"
import React from "react"

interface IProps {
  data: MovementDetailResponse
}

export const MovementHeaderInfo: React.FC<IProps> = ({ data }) => {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="space-y-3">
      <DetailHeaderInfo>
        <DetailHeaderInfoField id="number" label="Хөдөлгөөний дугаар" value={data.number} />
        <DetailHeaderInfoField id="date" label="Огноо" value={data.date} />
        <DetailHeaderInfoField
          id="outcomeStorage"
          label="Зарлагын байршил"
          value={`${data.outcomeStorageCode} - ${data.outcomeStorageName}`}
        />
        <DetailHeaderInfoField
          id="incomeStorage"
          label="Орлогын байршил"
          value={`${data.incomeStorageCode} - ${data.incomeStorageName}`}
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
            id="outcomeSendStatus"
            label="Зарлага илгээх"
            value={data.outcomeSend.status.description}
          />
          <DetailHeaderInfoField
            id="outcomeSendToSapStatus"
            label="Зарлага илгээх (SAP)"
            value={data.outcomeSendToSap?.status.description ?? "-"}
          />
          <DetailHeaderInfoField
            id="incomeSendStatus"
            label="Орлого илгээх"
            value={data.incomeSend.status.description}
          />
          <DetailHeaderInfoField
            id="incomeSendToSapStatus"
            label="Орлого илгээх (SAP)"
            value={data.incomeSendToSap?.status.description ?? "-"}
          />
          <DetailHeaderInfoField
            id="differenceStatus"
            label="Зөрүү төлөв"
            value={data.differenceStatus.description}
          />
          <DetailHeaderInfoField
            id="adjustOutcomeSendStatus"
            label="Зарлагын залруулга илгээх"
            value={data.adjustOutcomeSend?.status?.description ?? "-"}
          />
          <DetailHeaderInfoField
            id="adjustOutcomeSendToSapStatus"
            label="Зарлагын залруулга илгээх (SAP)"
            value={data.adjustOutcomeSendToSap?.status?.description ?? "-"}
          />
          <DetailHeaderInfoField
            id="adjustIncomeSendStatus"
            label="Орлогын залруулга илгээх"
            value={data.adjustIncomeSend?.status?.description ?? "-"}
          />
          <DetailHeaderInfoField
            id="adjustIncomeSendToSapStatus"
            label="Орлогын залруулга илгээх (SAP)"
            value={data.adjustIncomeSendToSap?.status?.description ?? "-"}
          />
          <DetailHeaderInfoField id="outcomeBy" label="Зарлага хийсэн" value={data.outcomeBy ?? ""} />
          <DetailHeaderInfoField id="incomeBy" label="Орлого хийсэн" value={data.incomeBy ?? ""} />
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
