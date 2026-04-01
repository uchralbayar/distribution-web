"use client"

import InfoBreadcrumb from "../breadcrumb"
import CreateTransportModelButton from "@/features/transport-models/components/create-transport-model-button"
import TransportModelList from "@/features/transport-models/components/transport-model-list"
import useTransportModels from "@/features/transport-models/hooks/useTransportModels"
import { Card } from "antd"
import { useEffect, useState } from "react"

const TransportModelsPage = () => {
  const [isDeleted, setIsDeleted] = useState(false)
  const { data, isLoading, error, refetch } = useTransportModels(isDeleted)
  useEffect(() => {
    refetch()
  }, [isDeleted, refetch])
  return (
    <>
      <InfoBreadcrumb currentTitle="Тээврийн хэрэгслийн төрөл" />
      <div className="flex justify-between space-y-2">
        <h1 className="scroll-m-20 text-2xl font-bold tracking-tight">
          Тээврийн хэрэгслийн төрлийн мэдээлэл
        </h1>
        <CreateTransportModelButton onCreated={refetch} />
      </div>
      <div className="pb-10 pt-6">
        <Card>
          <TransportModelList
            data={data}
            isLoading={isLoading}
            error={error}
            onChange={refetch}
            setIsDeleted={setIsDeleted}
          />
        </Card>
      </div>
    </>
  )
}

export default TransportModelsPage
