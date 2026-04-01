"use client"

import DashboardCountItem from "./dashboard-count-item"
import { HubConnectionBuilder } from "@microsoft/signalr"
import { Building2Icon, QrCodeIcon, StoreIcon, TruckIcon, UserIcon } from "lucide-react"
import { getSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import React, { useEffect, useState } from "react"

const DashboardInfoCount = () => {
  const [companyCount, setCompanyCount] = useState<number>(0)
  const [divisionCount, setDivisionCount] = useState<number>(0)
  const [employeeCount, setEmployeeCount] = useState<number>(0)
  const [distributorCount, setDistributorCount] = useState<number>(0)
  const [driverCount, setDriverCount] = useState<number>(0)
  const [goodsPreparerCount, setGoodsPreparerCount] = useState<number>(0)
  const [userCount, setUserCount] = useState<number>(0)
  const [storemanCount, setStoremanCount] = useState<number>(0)
  const [productCount, setProductCount] = useState<number>(0)
  const [transportCount, setTransportCount] = useState<number>(0)
  const [transportModelCount, setTransportModelCount] = useState<number>(0)
  const [customerCount, setCustomerCount] = useState<number>(0)
  const router = useRouter()

  useEffect(() => {
    infoDashboardListener()
  }, [router])

  const infoDashboardListener = async () => {
    try {
      const session = await getSession()
      let connection = new HubConnectionBuilder()
        .withUrl(`${process.env.NEXT_PUBLIC_HUB_BASE_URL}/info-dashboard-hub`)
        .withAutomaticReconnect()
        .build()

      connection.on("ReceiveCompanyCount", setCompanyCount)
      connection.on("ReceiveDivisionCount", setDivisionCount)
      connection.on("ReceiveStoremanCount", setStoremanCount)
      connection.on("ReceiveDistributorCount", setDistributorCount)
      connection.on("ReceiveDriverCount", setDriverCount)
      connection.on("ReceiveGoodsPreparerCount", setGoodsPreparerCount)
      connection.on("ReceiveUserCount", setUserCount)
      connection.on("ReceiveEmployeeCount", setEmployeeCount)
      connection.on("ReceiveProductCount", setProductCount)
      connection.on("ReceiveTransportCount", setTransportCount)
      connection.on("ReceiveTransportModelCount", setTransportModelCount)
      connection.on("ReceiveCustomerCount", setCustomerCount)

      connection
        .start()
        .then(() => console.log("Connected to InfoHub"))
        .catch((err) => console.error("InfoHub connection error:", err))
    } catch (e) {
      console.log(e)
    }
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      <DashboardCountItem
        value={companyCount}
        label="Компани"
        href="/infos/companies"
        icon={<Building2Icon className="h-4 w-4 text-muted-foreground" />}
      />
      <DashboardCountItem
        value={divisionCount}
        label="Салбар"
        href="/infos/divisions"
        icon={<StoreIcon className="h-4 w-4 text-muted-foreground" />}
      />
      <DashboardCountItem
        value={storemanCount}
        label="Нярав"
        href="/infos/employees"
        icon={<UserIcon className="h-4 w-4 text-muted-foreground" />}
      />
      <DashboardCountItem
        value={distributorCount}
        label="Түгээгч"
        href="/infos/employees"
        icon={<UserIcon className="h-4 w-4 text-muted-foreground" />}
      />
      <DashboardCountItem
        value={driverCount}
        label="Жолооч"
        href="/infos/employees"
        icon={<UserIcon className="h-4 w-4 text-muted-foreground" />}
      />
      <DashboardCountItem
        value={goodsPreparerCount}
        label="Бараа бэлтгэгч"
        href="/infos/employees"
        icon={<UserIcon className="h-4 w-4 text-muted-foreground" />}
      />
      <DashboardCountItem
        value={userCount}
        label="Хэрэглэгч"
        href="/infos/users"
        icon={<UserIcon className="h-4 w-4 text-muted-foreground" />}
      />
      <DashboardCountItem
        value={employeeCount}
        label="Ажилтан"
        href="/infos/employees"
        icon={<UserIcon className="h-4 w-4 text-muted-foreground" />}
      />
      <DashboardCountItem
        value={productCount}
        label="Бараа"
        href="/infos/products"
        icon={<QrCodeIcon className="h-4 w-4 text-muted-foreground" />}
      />
      <DashboardCountItem
        value={transportCount}
        label="Тээврийн хэрэгсэл"
        href="/infos/transports"
        icon={<TruckIcon className="h-4 w-4 text-muted-foreground" />}
      />
      <DashboardCountItem
        value={transportModelCount}
        label="Тээврийн хэрэгслийн төрөл"
        href="/infos/transport-models"
        icon={<TruckIcon className="h-4 w-4 text-muted-foreground" />}
      />
      <DashboardCountItem
        value={customerCount}
        label="Харилцагч"
        href="/infos/customers"
        icon={<UserIcon className="h-4 w-4 text-muted-foreground" />}
      />
    </div>
  )
}

export default DashboardInfoCount
