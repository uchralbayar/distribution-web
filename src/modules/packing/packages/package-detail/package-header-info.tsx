import { PackageResponse } from "./package-scheme"
import DetailHeaderInfo from "@/components/detail-header-info/detail-header-info"
import DetailHeaderInfoField from "@/components/detail-header-info/detail-header-info-field"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { CaretDownIcon, CaretUpIcon } from "@radix-ui/react-icons"
import React from "react"

interface IProps {
  data: PackageResponse
}

const PackageHeaderInfo: React.FC<IProps> = ({ data }) => {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="space-y-3">
      <DetailHeaderInfo>
        <DetailHeaderInfoField id="number" label="Пакежийн дугаар" value={data.number} />
        <DetailHeaderInfoField id="date" label="Огноо" value={data.date} />
        <DetailHeaderInfoField id="status" label="Төлөв" value={data.status.description} />
        <DetailHeaderInfoField
          id="storageName"
          label="Бэлтгэсэн байршил"
          value={`${data.fromStorageCode} - ${data.fromStorageName}`}
        />
      </DetailHeaderInfo>
      <CollapsibleContent>
        <DetailHeaderInfo>
          <DetailHeaderInfoField id="orderNumber" label="Захиалгын дугаар" value={data.orderNumber} />
          <DetailHeaderInfoField
            id="goodsIssueNumber"
            label="Бараа гаргалтын дугаар"
            value={data.goodsIssueNumber}
          />
          <DetailHeaderInfoField
            id="distributeNumber"
            label="Түгээлтийн дугаар"
            value={data.distributeNumber ?? "-"}
          />
          <DetailHeaderInfoField id="description" label="Товч мэдээлэл" value={data.description} />
          <DetailHeaderInfoField id="customerName" label="Харилцагчийн нэр" value={data.customerName} />
          <DetailHeaderInfoField
            id="customerAddress"
            label="Харилцагчийн хаяг"
            value={data.customerAddress}
          />
          <DetailHeaderInfoField id="customerPhones" label="Утас" value={data.customerPhones?.toString()} />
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

export default PackageHeaderInfo
