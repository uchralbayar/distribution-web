import { useGetDistributes } from "../../hooks/useGetDistributes"
import DistributeColumns from "./distribute-columns"
import { DistributeFilterParams } from "./distribute-filter/distribute-filter-schema"
import { DataListPro } from "@/components/data-list-pro"
import React from "react"

interface IProps {
  params: DistributeFilterParams
  filter: React.ReactElement
}

const DistributeList: React.FC<IProps> = ({ params, filter }) => {
  const { isLoading, error, data, refetch } = useGetDistributes(params)
  const columns = DistributeColumns({ onChanged: refetch })

  return (
    <DataListPro
      data={data}
      columns={columns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[filter]}
      defaultColumnVisibility={{
        "Харилцагчийн утас": false,
        "Харилцагчийн хаяг": false,
        "Пакежийн тоо": false,
        "Ачилтын тоо": false,
        "Хүргэлтийн тоо": false,
        "Нийт тоо хэмжээ": false,
        "Нийт буцаасан тоо хэмжээ": false,
        "Тээврийн хэрэгслийн даац (тн)": false,
        "Тээврийн хэрэгслийн эзлэхүүн (м3)": false,
        "Нийт жин (тн)": false,
        "Нийт эзлэхүүн (м3)": false,
        "Нийт бодит жин (тн)": false,
        "Нийт бодит эзлэхүүн (м3)": false,
        "Үүсгэсэн хэрэглэгч": false,
        "Үүсгэсэн огноо": false,
        "Зассан хэрэглэгч": false,
        "Зассан огноо": false,
        "Туслахтай эсэх": false,
        "Туслахын тоо": false,
      }}
      viewOption={true}
    />
  )
}

export default DistributeList
