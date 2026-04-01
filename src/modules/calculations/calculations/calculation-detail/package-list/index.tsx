import { CalculationResponse } from "../calculation-schema"
import { PackageColumns } from "./package-columns"
import { DataList } from "@/components/data-list"
import React from "react"

interface IProps {
  calculation: CalculationResponse
  onAddedOrRemoved: () => void
}

const PackageList: React.FC<IProps> = ({ calculation, onAddedOrRemoved }) => {
  const columns = PackageColumns({
    calculation,
    onAddedOrRemoved,
  })

  return (
    <DataList
      data={calculation?.packages ?? []}
      columns={columns}
      searchPlaceholder={"Дугаараар хайх..."}
      searchColumnId={"Пакежийн дугаар"}
      searchPlaceholderClassName="xl-[200px]"
      defaultColumnVisibility={{
        "Явсан км-ийн тооцооллын алдааны мэдээлэл": false,
      }}
    />
  )
}

export default PackageList
