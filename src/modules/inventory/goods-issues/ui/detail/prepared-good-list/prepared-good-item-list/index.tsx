import { PreparedGoodItemColumns } from "./columns"
import { DataList } from "@/components/data-list"
import { PreparedGoodResponse } from "@/modules/inventory/goods-issues/data/contracts/PreparedGoodResponse"
import React from "react"

type Props = {
  prepadedGood: PreparedGoodResponse
}

export function PreparedGoodItemList({ prepadedGood }: Props) {
  return (
    <DataList
      data={prepadedGood?.items}
      columns={PreparedGoodItemColumns}
      searchColumnId={"Барааны код"}
      searchPlaceholder={"Барааны кодоор хайх..."}
      searchPlaceholderClassName="w-[200px] xl:w-[400px]"
      defaultColumnVisibility={{
        "Барааны үзүүлэлт 1": false,
      }}
    ></DataList>
  )
}
