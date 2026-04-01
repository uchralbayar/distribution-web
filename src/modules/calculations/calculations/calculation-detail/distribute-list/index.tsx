import { CalculationResponse } from "../calculation-schema"
import AddDeliveriesButton from "./add-distributes/add-deliveries-button"
import CancelDeliveriesButton from "./cancel-distributes/cancel-deliveries-button"
import { DistributesColumns } from "./distribute-columns"
import { DateFacetedFilter } from "./faceted-filters/date-faceted-filter"
import { DistributeDistributorFilter } from "./faceted-filters/distribute-distributor-filter"
import { DistributeDriverFilter } from "./faceted-filters/distribute-driver-filter"
import { StatusFacetedFilter } from "./faceted-filters/status-faceted-filter"
import { DataList } from "@/components/data-list"
import React, { useState } from "react"

interface IProps {
  calculation: CalculationResponse
  onChanged: () => void
}

const DistributeList: React.FC<IProps> = ({ calculation, onChanged }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const columns = DistributesColumns({
    calculation,
    onChanged,
  })
  return (
    <DataList
      data={calculation?.distributes ?? []}
      columns={columns}
      searchPlaceholder={"Дугаараар хайх..."}
      searchColumnId={"Түгээлтийн дугаар"}
      facetedFilters={(table) => [
        <DateFacetedFilter table={table} key={0} />,
        <DistributeDistributorFilter table={table} key={1} />,
        <DistributeDriverFilter table={table} key={2} />,
        <StatusFacetedFilter table={table} key={3} />,
      ]}
      selectedItem={(ids: string[]) => setSelectedIds(ids)}
      defaultColumnVisibility={{
        "Пакежийн тоо": false,
        "Нийт эзлэхүүн (м3)": false,
      }}
    >
      {calculation?.status.id < 2 && (
        <>
          <CancelDeliveriesButton
            calculationId={calculation.id}
            selectedIds={selectedIds}
            onDataChanged={() => {
              onChanged()
            }}
          />
          <AddDeliveriesButton
            calculation={calculation}
            selectedIds={selectedIds}
            onDataChanged={() => {
              onChanged()
            }}
          />
        </>
      )}
    </DataList>
  )
}

export default DistributeList
