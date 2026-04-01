import useGetTariffs from "../../hooks/useGetTariffs"
import { TariffFilterParams } from "./filter/tariff-filter-schema"
import TariffColumns from "./tariff-columns"
import { DataListPro } from "@/components/data-list-pro"
import React from "react"

interface IProps {
  filterParams: TariffFilterParams
  filter: React.ReactElement
}

const TariffList: React.FC<IProps> = ({ filterParams, filter }) => {
  const { isLoading, error, data, refetch } = useGetTariffs(filterParams)
  const columns = TariffColumns({ onChanged: refetch })

  return (
    <DataListPro
      data={data}
      columns={columns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[filter]}
      defaultColumnVisibility={{
        "Үүсгэсэн хэрэглэгч": false,
        "Үүсгэсэн огноо": false,
        "Зассан хэрэглэгч": false,
        "Зассан огноо": false,
      }}
    />
  )
}

export default TariffList
