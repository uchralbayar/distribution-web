"use client"

import useGetRefundById from "../../hooks/useGetRefundById"
import RefundHeader from "./RefundHeader"
import RefundItemTable from "./items/refund-item-table"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import React from "react"

interface IProps {
  refundId: string
}

const RefundDetail: React.FC<IProps> = ({ refundId }) => {
  const { refund, isLoading, error, refetch } = useGetRefundById(refundId)

  if (error) {
    return <div>Error message: {error.message}</div>
  }

  if (isLoading) {
    return <div>Loading...</div>
  }

  return (
    <Card>
      <CardHeader>
        <RefundHeader refund={refund!} />
      </CardHeader>
      <CardContent>
        <RefundItemTable refund={refund!} onDataChanged={() => refetch()} />
      </CardContent>
    </Card>
  )
}

export default RefundDetail
