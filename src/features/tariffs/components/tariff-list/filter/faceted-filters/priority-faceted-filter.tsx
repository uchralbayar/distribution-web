import { DataTableFacetedFilterPro } from "@/components/data-list-pro/data-table-faceted-filter-pro"
import useGetConstants from "@/features/constants/hooks/useGetConstants"

type Props = {
  value?: (string | number)[]
  onChange: (value?: (string | number)[]) => void
}

export const PriorityFacetedFilter: React.FC<Props> = ({ value, onChange }) => {
  const { isLoading, error, data } = useGetConstants("priority")

  return (
    <DataTableFacetedFilterPro
      title="Чухалын зэрэг"
      options={
        data?.map((s) => {
          return { label: s.description, value: s.id }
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
