import { CustomerDetailResponse } from "./customer-detail-schema"
import DetailHeaderInfo from "@/components/detail-header-info/detail-header-info"
import DetailHeaderInfoField from "@/components/detail-header-info/detail-header-info-field"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { CaretDownIcon, CaretUpIcon } from "@radix-ui/react-icons"
import React from "react"

interface IProps {
  data: CustomerDetailResponse
}

const CustomerHeaderInfo: React.FC<IProps> = ({ data }) => {
  const [isOpen, setIsOpen] = React.useState(false)
  console.log(data)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="space-y-3">
      <DetailHeaderInfo>
        <DetailHeaderInfoField id="code" label="Код" value={data.code} />
        <DetailHeaderInfoField id="name" label="Нэр" value={data.name} />
        <DetailHeaderInfoField id="parentName" label="Овог" value={data.parentName} />
        <DetailHeaderInfoField id="registryNumber" label="Регистрийн дугаар" value={data.registryNumber} />
      </DetailHeaderInfo>
      <CollapsibleContent>
        <DetailHeaderInfo>
          <DetailHeaderInfoField id="phones" label="Утас" value={data.phones.toString()} />
          <DetailHeaderInfoField id="address" label="Хаяг" value={data.address?.detail} />
          <DetailHeaderInfoField
            id="regionCode"
            label="Бүсчлэл"
            value={`${data.regionCode} - ${data.regionName}`}
          />
          <DetailHeaderInfoField id="longitude" label="Уртраг" value={data.longitude} />
          <DetailHeaderInfoField id="latitude" label="Өргөрөг" value={data.latitude} />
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

export default CustomerHeaderInfo
