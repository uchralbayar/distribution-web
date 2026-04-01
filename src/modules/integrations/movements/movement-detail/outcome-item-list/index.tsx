import { MovementDetailResponse } from "../movement-detail-schema"
import { OutcomeItemColumns } from "./outcome-item-columns"
import { DataList } from "@/components/data-list"
import React from "react"

interface IProps {
  movement: MovementDetailResponse
}

export const OutcomeItemList: React.FC<IProps> = ({ movement }) => {
  const columns = OutcomeItemColumns()
  return (
    <DataList
      data={movement?.outcomeItems}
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
