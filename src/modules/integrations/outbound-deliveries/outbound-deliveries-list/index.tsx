import { OutboundDeliveriesFilterParams } from "../outbound-deliveries-filter/outbound-deliveries-filter-schema"
import { OutboundDeliveriesColumns } from "./outbound-deliveries-columns"
import { useGetOutboundDeliveries } from "./useGetOutboundDeliveries"
import { DataListPro } from "@/components/data-list-pro"
import React from "react"

interface IProps {
  params: OutboundDeliveriesFilterParams
  filter: React.ReactElement
}

export const OutboundDeliveriesList: React.FC<IProps> = ({ params, filter }) => {
  const { isLoading, error, data, refetch } = useGetOutboundDeliveries(params)
  const columns = OutboundDeliveriesColumns({ onChanged: refetch })

  return (
    <DataListPro
      data={data}
      columns={columns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[filter]}
      defaultColumnVisibility={{
        "Бэлтгэн нийлүүлэгч": false,
      }}
      viewOption={true}
    />
  )
}
