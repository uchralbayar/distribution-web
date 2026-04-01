import { TariffResponse } from "../../types/tariff-response"
import DetailHeaderInfo from "@/components/detail-header-info/detail-header-info"
import DetailHeaderInfoField from "@/components/detail-header-info/detail-header-info-field"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { CaretDownIcon, CaretUpIcon } from "@radix-ui/react-icons"
import React from "react"

interface IProps {
  data: TariffResponse
}

const TariffHeaderInfo: React.FC<IProps> = ({ data }) => {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="space-y-3">
      <DetailHeaderInfo>
        <DetailHeaderInfoField id="type" label="Тарифын төрөл" value={data.type.description} />
        <DetailHeaderInfoField
          id="saleType"
          label="Бараа гаргалтын төрөл"
          value={data.saleType.description}
        />
        <DetailHeaderInfoField id="priority" label="Чухалын зэрэг" value={data.priority.description} />
        <DetailHeaderInfoField id="beginDate" label="Эхлэх огноо" value={data.beginDate} />
      </DetailHeaderInfo>
      <CollapsibleContent>
        <DetailHeaderInfo>
          <DetailHeaderInfoField id="endDate" label="Дуусах огноо" value={data.endDate} />
          <DetailHeaderInfoField id="price" label="Тариф" value={data.price.toFixed(2)} />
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

export default TariffHeaderInfo
