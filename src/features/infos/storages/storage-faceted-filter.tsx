import { DataTableFacetedFilterPro } from "@/components/data-list-pro/data-table-faceted-filter-pro"
import useGetStorages from "@/features/infos/storages/hooks/useStorages"

type Props = {
  title: string
  value?: (string | number)[]
  onChange: (value?: (string | number)[]) => void
}

export const StorageFacetedFilter: React.FC<Props> = ({ title, value, onChange }) => {
  const { isLoading, error, data } = useGetStorages()

  return (
    <DataTableFacetedFilterPro
      title={title}
      options={
        data?.map((s) => {
          return { label: s.code + " - " + s.name, value: s.id }
        }) ?? []
      }
      isLoading={isLoading}
      error={error}
      contentClassName="w-[320px]"
      value={value}
      onChange={onChange}
    />
  )
}
