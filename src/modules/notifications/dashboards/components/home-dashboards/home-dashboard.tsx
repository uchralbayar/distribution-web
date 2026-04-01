"use client"

import { OrderMonthChartResponse } from "../../Types/OrderMonthChartResponse"
import { OrderStatusCountsResponse } from "../../Types/OrderStatusCountsResponse"
import { OrderTypeChartResponse } from "../../Types/OrderTypeChartResponse"
import OrderMonthChartComponent from "./order-month-chart-component"
import DashboardOrderStatusCount from "./order-status-counts-component"
import OrderTypeChartComponent from "./order-type-chart-component"
import { HubConnectionBuilder } from "@microsoft/signalr"
import { getSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import React, { useEffect, useState } from "react"

const HomeDashboard = () => {
  const [orderStatusCounts, setOrderStatusCounts] = useState<OrderStatusCountsResponse>({
    newCount: 0,
    warehouseAllocatedCount: 0,
    preparingCount: 0,
    deliveringCount: 0,
    completedCount: 0,
  })
  const [orderMonthChart, setOrderMonthChart] = useState<OrderMonthChartResponse>({ datas: [] })
  const [orderTypeChart, setOrderTypeChart] = useState<OrderTypeChartResponse>({ total: 0, datas: [] })
  const router = useRouter()

  useEffect(() => {
    setupSignalRConnection()
  }, [router])

  const setupSignalRConnection = async () => {
    try {
      const session = await getSession()
      let connection = new HubConnectionBuilder()
        .withUrl(`${process.env.NEXT_PUBLIC_HUB_BASE_URL}/home-dashboard-hub`)
        .withAutomaticReconnect()
        .build()

      connection.on("ReceiveOrderStatusCounts", (data) => {
        setOrderStatusCounts(data)
      })

      connection.on("ReceiveOrderMonthChart", (data) => {
        setOrderMonthChart(data)
      })

      connection.on("ReceiveOrderTypeChart", (data) => {
        setOrderTypeChart(data)
      })

      connection
        .start()
        .then(() => console.log("Connected to HomeHub"))
        .catch((err) => console.error("HomeHub connection error:", err))
    } catch (e) {
      console.log(e)
    }
  }

  return (
    <>
      <DashboardOrderStatusCount data={orderStatusCounts} />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <OrderMonthChartComponent data={orderMonthChart} />
        <OrderTypeChartComponent data={orderTypeChart} />
      </div>
    </>
  )
}

export default HomeDashboard
