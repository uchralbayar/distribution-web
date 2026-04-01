import { ICustomerResponse } from "../../types/Responses/customer-response"
import DetailHeaderInfo from "@/components/detail-header-info/detail-header-info"
import DetailHeaderInfoField from "@/components/detail-header-info/detail-header-info-field"
import React from "react"

interface IProps {
  data: ICustomerResponse
}

const CustomerHeader: React.FC<IProps> = ({ data }) => {
  return (
    <DetailHeaderInfo>
      <DetailHeaderInfoField id="number" label="Ачилтын код" value={data.code} />
      <DetailHeaderInfoField id="name" label="Нэр" value={data.name} />
      <DetailHeaderInfoField id="parentName" label="Овог" value={data.parentName} />
      <DetailHeaderInfoField id="registryNumber" label="Pегистр" value={data.registryNumber} />
      <DetailHeaderInfoField id="phones" label="Утасны дугаар" value={data.phones?.toString()} />
      <DetailHeaderInfoField id="types" label="Төрөл" value={data.types?.toString()} />
      <DetailHeaderInfoField id="createdBy" label="Үүсгэсэн хэрэглэгч" value={data.createdBy} />
      <DetailHeaderInfoField id="createdOn" label="Үүсгэсэн огноо" value={data.createdOn} />
      {/* <DetailHeaderInfoField id="updatedBy" label="Зассан хэрэглэгч" value={data.modifiedBy} /> */}
      {/* <DetailHeaderInfoField id="modifiedOn" label="Зассан огноо" value={data.modifiedOn} /> */}
    </DetailHeaderInfo>
  )
}

export default CustomerHeader
