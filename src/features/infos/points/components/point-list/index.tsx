import { useGetPoints } from "../../hooks/useGetPoints"
import PointColumns from "./columns"
import { PointFilterParams } from "./filters/schema"
import { DataListPro } from "@/components/data-list-pro"
import React from "react"

interface IProps {
  params: PointFilterParams
  filter: React.ReactElement
}

const PointList: React.FC<IProps> = ({ params, filter }) => {
  const { isLoading, error, data, refetch } = useGetPoints(params)
  const columns = PointColumns({ onDataChanged: refetch })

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

export default PointList
