import { MovementDetailResponse } from "../movement-detail-schema"
import { IncomeItemColumns } from "./income-item-columns"
import { DataList } from "@/components/data-list"
import React from "react"

interface IProps {
  movement: MovementDetailResponse
  onChanged: () => void
}

export const IncomeItemList: React.FC<IProps> = ({ movement, onChanged }) => {
  const columns = IncomeItemColumns({ movement, onChanged })
  return (
    <DataList
      data={movement?.incomeItems}
      columns={columns}
      searchPlaceholder={"Барааны кодоор хайх..."}
      searchPlaceholderClassName="w-[200px] xl:w-[400px]"
      searchColumnId={"Барааны код"}
      defaultColumnVisibility={{
        "Барааны үзүүлэлт 1": false,
      }}
    ></DataList>
  )
}
