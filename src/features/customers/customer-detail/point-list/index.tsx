import { CustomerDetailResponse } from "../customer-detail-schema"
import { PointColumns } from "./point-columns"
import { DataList } from "@/components/data-list"
import React from "react"

interface IProps {
  customer: CustomerDetailResponse
}

const PointList: React.FC<IProps> = ({ customer }) => {
  const columns = PointColumns({ customerId: customer?.id })
  return (
    <DataList
      data={customer?.points}
      columns={columns}
      searchPlaceholder={"Нэрээр хайна уу..."}
      searchPlaceholderClassName="w-[200px] xl:w-[400px]"
      searchColumnId={"Нэр"}
    />
  )
}

export default PointList
