import { DataTableFacetedFilter } from "@/components/data-table/data-table-faceted-filter"
import { useGetDriversForSelector } from "@/features/drivers/hooks/useGetDriversForSelector"
import { Table } from "@tanstack/react-table"

interface IProps<TData> {
  table: Table<TData>
}

export function DistributeDriverFilter<TData>({ table }: IProps<TData>) {
  const { isLoading, error, data } = useGetDriversForSelector()

  return (
    <DataTableFacetedFilter
      column={table.getColumn("Жолооч")}
      title="Жолооч"
      options={
        data?.map((s) => {
          return { label: s.code + " - " + s.lastName + " - " + s.firstName, value: s.id }
        }) ?? []
      }
      isLoading={isLoading}
      error={error}
      contentClassName="w-[320px]"
    />
  )
}
