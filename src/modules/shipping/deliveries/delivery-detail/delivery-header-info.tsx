import { DeliveryDetailResponse } from "./delivery-detail-schema"
import { getDeliveryByVerifyCodeAsync } from "./useGetDeliveryByVerifyCode"
import DetailHeaderInfo from "@/components/detail-header-info/detail-header-info"
import DetailHeaderInfoField from "@/components/detail-header-info/detail-header-info-field"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { CaretDownIcon, CaretUpIcon, EyeNoneIcon } from "@radix-ui/react-icons"
import { EyeIcon } from "lucide-react"
import React from "react"

interface IProps {
  data: DeliveryDetailResponse
}

const DeliveryHeaderInfo: React.FC<IProps> = ({ data }) => {
  const [isOpen, setIsOpen] = React.useState(false)
  const [verifyCode, setVerifyCode] = React.useState("****")

  const getVerifyCode = (id: string) => {
    getDeliveryByVerifyCodeAsync(id).then((e) => {
      setVerifyCode(e)
      if (verifyCode == "****") {
        setVerifyCode(e)
      } else {
        setVerifyCode("****")
      }
    })
  }

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="space-y-3">
      <DetailHeaderInfo>
        <DetailHeaderInfoField id="number" label="Хүргэлтийн дугаар" value={data.number} />
        <DetailHeaderInfoField id="date" label="Огноо" value={data.date} />
        <DetailHeaderInfoField id="status" label="Төлөв" value={data.status.description} />
        <DetailHeaderInfoField id="orderNumber" label="Захиалгын дугаар" value={data.orderNumber} />
      </DetailHeaderInfo>
      <CollapsibleContent>
        <DetailHeaderInfo>
          <DetailHeaderInfoField
            id="distributeNumber"
            label="Түгээлтийн дугаар"
            value={data.distributeNumber}
          />
          <DetailHeaderInfoField
            id="verifyCode"
            label="Баталгаажуулах код"
            value={verifyCode}
            className="cursor-pointer opacity-100"
          >
            {verifyCode == "****" ? (
              <EyeIcon className="h-4 w-4" onClick={() => getVerifyCode(data.id)} />
            ) : (
              <EyeNoneIcon className="h-4 w-4" onClick={() => getVerifyCode(data.id)} />
            )}
          </DetailHeaderInfoField>
          <DetailHeaderInfoField
            id="messageStatus"
            label="Мессежийн төлөв"
            value={data.messageStatus.description}
          />
          <DetailHeaderInfoField
            id="messageSendingOn"
            label="Мессеж илгээсэн огноо"
            value={data.messageSendingOn ?? ""}
          />
          <DetailHeaderInfoField id="customerName" label="Харилцагчийн нэр" value={data.customerName} />
          <DetailHeaderInfoField
            id="customerPhones"
            label="Харилцагчийн утас"
            value={data.customerPhones.join(", ")}
          />
          <DetailHeaderInfoField
            id="description"
            label="Харилцагчийн хаяг"
            value={data.customerAddress?.description}
          />
          <DetailHeaderInfoField id="driverName" label="Жолоочийн нэр" value={data.driverName} />
          <DetailHeaderInfoField
            id="driverPhones"
            label="Жолоочийн утас"
            value={data.driverPhones.join(", ")}
          />
          <DetailHeaderInfoField id="distributorName" label="Түгээгчийн нэр" value={data.distributorName} />
          <DetailHeaderInfoField
            id="distributorPhones"
            label="Түгээгчийн утас"
            value={data.distributorPhones.join(", ")}
          />
          <DetailHeaderInfoField id="createdBy" label="Үүсгэсэн хэрэглэгч" value={data.createdBy} />
          <DetailHeaderInfoField id="createdOn" label="Үүсгэсэн огноо" value={data.createdOn} />
          <DetailHeaderInfoField id="modifiedBy" label="Зассан хэрэглэгч" value={data.modifiedBy ?? ""} />
          <DetailHeaderInfoField id="modifiedOn" label="Зассан огноо" value={data.modifiedOn ?? ""} />
        </DetailHeaderInfo>
      </CollapsibleContent>
      <CollapsibleTrigger asChild>
        <div className="flex justify-center">
          <Button variant="ghost" size="sm" className="h-5 w-full">
            {isOpen ? <CaretUpIcon /> : <CaretDownIcon />}
          </Button>
        </div>
      </CollapsibleTrigger>
    </Collapsible>
  )
}

export default DeliveryHeaderInfo
