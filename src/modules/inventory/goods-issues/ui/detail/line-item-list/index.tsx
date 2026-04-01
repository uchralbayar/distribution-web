import { GoodsIssueResponse } from "../../../data/contracts/GoodsIssueResponse"
import { LineItemColumns } from "./columns"
import { DataList } from "@/components/data-list"
import React from "react"

type Props = {
  goodsIssue: GoodsIssueResponse
}

export function LineItemList({ goodsIssue }: Props) {
  return (
    <DataList
      data={goodsIssue?.lineItems}
      columns={LineItemColumns}
      searchPlaceholder={"Барааны кодоор хайх..."}
      searchPlaceholderClassName="w-[200px] xl:w-[400px]"
      searchColumnId={"Барааны код"}
      defaultColumnVisibility={{
        "Барааны үзүүлэлт 1": false,
      }}
    ></DataList>
  )
}
