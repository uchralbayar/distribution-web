import { useGetLocations } from "../../hooks/useGetLocations"
import LocationColumns from "./columns"
import { LocationFilterParams } from "./filters/schema"
import { DataListPro } from "@/components/data-list-pro"
import React from "react"

interface IProps {
  params: LocationFilterParams
  filter: React.ReactElement
}

const LocationList: React.FC<IProps> = ({ params, filter }) => {
  const { isLoading, error, data, refetch } = useGetLocations(params)
  const columns = LocationColumns({ onDataChanged: refetch })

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

export default LocationList
