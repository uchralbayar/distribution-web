import { CalculationFilterParams } from "../calculation-filter/calculation-filter-schema"
import CalculationColumns from "./calculation-columns"
import { useGetCalculations } from "./useGetCalculations"
import { DataListPro } from "@/components/data-list-pro"
import React from "react"

interface IProps {
  params: CalculationFilterParams
  filter: React.ReactElement
}

const CalculationList: React.FC<IProps> = ({ params, filter }) => {
  const { isLoading, error, data, refetch } = useGetCalculations(params)
  const columns = CalculationColumns({ onChanged: refetch })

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
      viewOption={true}
    />
  )
}

export default CalculationList
