import { DataTableFacetedFilterPro } from "@/components/data-list-pro/data-table-faceted-filter-pro"
import useGetConstants from "@/features/constants/hooks/useGetConstants"

type Props = {
  title: string
  type: string
  value?: (string | number)[]
  onChange: (value?: (string | number)[]) => void
}

export const ConstantFacetedFilter: React.FC<Props> = ({ title, type, value, onChange }) => {
  const { isLoading, error, data } = useGetConstants(type)

  return (
    <DataTableFacetedFilterPro
      title={title}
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
