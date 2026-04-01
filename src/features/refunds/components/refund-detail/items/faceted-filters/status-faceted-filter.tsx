import { DataTableFacetedFilter } from "@/components/data-table/data-table-faceted-filter"
import useGetOrderItemStatuses from "@/features/constants/hooks/useGetOrderItemStatuses"
import { Table } from "@tanstack/react-table"
import React from "react"

interface IProps<TData> {
  table: Table<TData>
}

export function StatusFacetedFilter<TData>({ table }: IProps<TData>) {
  const { isLoading, error, data } = useGetOrderItemStatuses()

  return (
    <DataTableFacetedFilter
      column={table.getColumn("Төлөв")}
      title="Төлөв"
      options={
        data?.map((s) => {
          return { label: s.description, value: s.id.toString() }
        }) ?? []
      }
      isLoading={isLoading}
      error={error}
      contentClassName="w-[320px]"
    />
  )
}
