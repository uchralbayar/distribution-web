"use client"

import InfoBreadcrumb from "../breadcrumb"
import { StoremanList } from "@/features/infos/storemans/components/storeman-list"
import { useGetStoremans } from "@/features/infos/storemans/hooks/useGetStoremans"
import { Card } from "antd"

const UsersPage = () => {
  const { data, isLoading, error, refetch } = useGetStoremans()

  return (
    <>
      <InfoBreadcrumb currentTitle="Нярав" />
      <div className="flex justify-between space-y-2">
        <h1 className="scroll-m-20 text-2xl font-bold tracking-tight">Нярвын мэдээлэл</h1>
      </div>
      <div className="pb-10 pt-6">
        <Card>
          <StoremanList data={data} isLoading={isLoading} error={error} onChanged={refetch} />
        </Card>
      </div>
    </>
  )
}

export default UsersPage
