import { MovementFilterParams } from "../movement-filter/movement-filter-schema"
import { MovementColumns } from "./movement-columns"
import { useGetMovements } from "./useGetMovements"
import { DataListPro } from "@/components/data-list-pro"
import React from "react"

interface IProps {
  params: MovementFilterParams
  filter: React.ReactElement
}

export const MovementList: React.FC<IProps> = ({ params, filter }) => {
  const { isLoading, error, data, refetch } = useGetMovements(params)
  const columns = MovementColumns({ onChanged: refetch })

  return (
    <DataListPro
      data={data}
      columns={columns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[filter]}
      defaultColumnVisibility={{
        "Бэлтгэн нийлүүлэгч": false,
        "Худалдан авалтын захиалгын дугаар": false,
        "Зарлага хийсэн": false,
        "Орлого хийсэн": false,
        "Зөрүү тодорхойлсон": false,
        "Зөрүү баталсан": false,
      }}
      viewOption={true}
    />
  )
}
