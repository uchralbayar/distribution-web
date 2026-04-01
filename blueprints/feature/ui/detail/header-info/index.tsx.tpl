import { __Entity__Response } from "../../../data/contracts/__Entity__Response"
import DetailHeaderInfo from "@/components/detail-header-info/detail-header-info"
import DetailHeaderInfoField from "@/components/detail-header-info/detail-header-info-field"
import React from "react"

type Props = { data: __Entity__Response }

export function __Entity__HeaderInfo({ data }: Props) {
  return (
    <div className="space-y-3">
      <DetailHeaderInfo>
        <DetailHeaderInfoField id="code" label="Код" value={data.code} />
        <DetailHeaderInfoField id="name" label="Нэр" value={data.name} />
        <DetailHeaderInfoField id="resource1" label="Нөөц талбар 1" value={data.resource1 ?? ""} />
        <DetailHeaderInfoField id="resource2" label="Нөөц талбар 2" value={data.resource2 ?? ""} />
        <DetailHeaderInfoField id="resource3" label="Нөөц талбар 3" value={data.resource3 ?? ""} />
        <DetailHeaderInfoField
          id="byIntegration"
          label="Интеграциар үүссэн эсэх"
          value={data.byIntegration ? "Тийм" : "Үгүй"}
        />
        <DetailHeaderInfoField id="createdBy" label="Үүсгэсэн хэрэглэгч" value={data.createdBy} />
        <DetailHeaderInfoField id="createdOn" label="Үүсгэсэн огноо" value={data.createdOn} />
        <DetailHeaderInfoField id="modifiedBy" label="Зассан хэрэглэгч" value={data.modifiedBy ?? ""} />
        <DetailHeaderInfoField id="modifiedOn" label="Зассан огноо" value={data.modifiedOn ?? ""} />
      </DetailHeaderInfo>
    </div>
  )
}

