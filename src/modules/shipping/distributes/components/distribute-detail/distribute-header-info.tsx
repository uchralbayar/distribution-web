import { DistributeResponse } from "./distribute-schema"
import DetailHeaderInfo from "@/components/detail-header-info/detail-header-info"
import DetailHeaderInfoField from "@/components/detail-header-info/detail-header-info-field"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { CaretDownIcon, CaretUpIcon } from "@radix-ui/react-icons"
import React from "react"

interface IProps {
  data: DistributeResponse
}

const DistributeHeaderInfo: React.FC<IProps> = ({ data }) => {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="space-y-3">
      <DetailHeaderInfo>
        <DetailHeaderInfoField id="number" label="Түгээлтийн дугаар" value={data.number} />
        <DetailHeaderInfoField id="date" label="Огноо" value={data.date} />
        <DetailHeaderInfoField id="status" label="Төлөв" value={data.status.description} />
        <DetailHeaderInfoField id="distributorName" label="Түгээгч" value={data.distributorName} />
      </DetailHeaderInfo>
      <CollapsibleContent>
        <DetailHeaderInfo>
          <DetailHeaderInfoField
            id="transportNumber"
            label="Тээврийн хэрэгслийн дугаар"
            value={data.transportNumber}
          />
          <DetailHeaderInfoField
            id="transportModel"
            label="Тээврийн хэрэгслийн загвар"
            value={data.transportModel}
          />
          <DetailHeaderInfoField id="transportDriver" label="Жолооч" value={data.transportDriver} />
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

export default DistributeHeaderInfo
