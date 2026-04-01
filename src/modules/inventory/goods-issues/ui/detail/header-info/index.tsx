import { GoodsIssueResponse } from "../../../data/contracts/GoodsIssueResponse"
import DetailHeaderInfo from "@/components/detail-header-info/detail-header-info"
import DetailHeaderInfoField from "@/components/detail-header-info/detail-header-info-field"
import { ProgressBar } from "@/components/progress-bar"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Label } from "@/components/ui/label"
import { CaretDownIcon, CaretUpIcon } from "@radix-ui/react-icons"
import React from "react"

type Props = { data: GoodsIssueResponse }

export function GoodsIssueHeaderInfo({ data }: Props) {
  const [isOpen, setIsOpen] = React.useState(false)
  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="space-y-3">
      <DetailHeaderInfo>
        <DetailHeaderInfoField id="number" label="Бараа гаргалтын дугаар" value={data.number} />
        <DetailHeaderInfoField id="date" label="Огноо" value={data.date} />
        <DetailHeaderInfoField
          id="fromStorageName"
          label="Бэлтгэх байршил"
          value={`${data.fromStorageCode} - ${data.fromStorageName}`}
        />
        <DetailHeaderInfoField
          id="orderCreatedByStorage"
          label="Захиалгын үүсгэсэн байршил"
          value={`${data.orderCreatedByStorageCode} - ${data.orderCreatedByStorageName}`}
        />
      </DetailHeaderInfo>
      <CollapsibleContent>
        <DetailHeaderInfo>
          <DetailHeaderInfoField
            id="goodsPreparerName"
            label="Бараа бэлтгэгч"
            value={data.goodsPreparerName}
          />
          <DetailHeaderInfoField
            id="vendorName"
            label="Бэлтгэн нийлүүлэгч"
            value={`${data.vendorCode} - ${data.vendorName}`}
          />
          <DetailHeaderInfoField id="orderNumber" label="Захиалгын дугаар" value={data.orderNumber} />
          <DetailHeaderInfoField
            id="orderType"
            label="Захиалгын төрөл"
            value={data.orderType.description}
          />
          <div className="grid gap-1.5">
            <Label htmlFor="packingProgress" className="pl-3 text-sm font-semibold">
              Пакежлах процесс
            </Label>
            <ProgressBar value={(data.packingProgress ?? 0) * 100} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="preparationProgress" className="pl-3 text-sm font-semibold">
              Хүргэлтийн процесс
            </Label>
            <ProgressBar value={(data.deliveryProgress ?? 0) * 100} />
          </div>
          <DetailHeaderInfoField id="status" label="Төлөв" value={data.status.description} />
          <DetailHeaderInfoField id="createdBy" label="Үүсгэсэн хэрэглэгч" value={data.createdBy} />
          <DetailHeaderInfoField id="createdOn" label="Үүсгэсэн огноо" value={data.createdOn} />
          <DetailHeaderInfoField id="modifiedBy" label="Зассан хэрэглэгч" value={data.modifiedBy ?? ""} />
          <DetailHeaderInfoField id="modifiedOn" label="Зассан огноо" value={data.modifiedOn ?? ""} />
          <DetailHeaderInfoField id="preparedBy" label="Бэлдсэн хэрэглэгч" value={data.preparedBy ?? ""} />
          <DetailHeaderInfoField id="preparedOn" label="Бэлдсэн огноо" value={data.preparedOn ?? ""} />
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
