"use client"

import useGetTransportOrderById from "../../hooks/useGetTransportOrderById"
import TransportOrderDetailHeaderForm from "./TransportOrderDetailHeaderForm"
import TransportOrderDetailTable from "./TransportOrderDetailTable"
import TransportOrderNewShipmentButton from "./TransportOrderNewShipmentButton"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import React from "react"

interface IProps {
  transportOrderId: string
}

const TransportOrderDetail: React.FC<IProps> = ({ transportOrderId }) => {
  const { transportOrder, isLoading, error, refetch } = useGetTransportOrderById(transportOrderId)

  if (error) {
    return <div>Error message: {error.message}</div>
  }

  if (isLoading) {
    return <div>Loading...</div>
  }

  return (
    <Card>
      <CardHeader>
        <TransportOrderDetailHeaderForm transportOrder={transportOrder!} />
      </CardHeader>
      <CardContent>
        <TransportOrderNewShipmentButton
          transportOrderId={transportOrder?.id!}
          onTransportOrderAddShipmentCreated={() => refetch()}
        />
        <TransportOrderDetailTable
          isLoading={isLoading}
          transportOrder={transportOrder!}
          onDataChanged={() => refetch()}
        />
      </CardContent>
    </Card>
  )
}

export default TransportOrderDetail
