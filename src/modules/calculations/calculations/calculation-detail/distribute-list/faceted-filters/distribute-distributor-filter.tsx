import { DataTableFacetedFilter } from "@/components/data-table/data-table-faceted-filter"
import { useGetDistributorsForSelector } from "@/features/distributors/hooks/useGetDistributorsForSelector"
import { Table } from "@tanstack/react-table"

interface IProps<TData> {
  table: Table<TData>
}

export function DistributeDistributorFilter<TData>({ table }: IProps<TData>) {
  const { isLoading, error, data } = useGetDistributorsForSelector()

  return (
    <DataTableFacetedFilter
      column={table.getColumn("Түгээгч")}
      title="Түгээгч"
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
