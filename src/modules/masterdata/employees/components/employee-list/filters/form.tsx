import { EmployeeFilterParams, resetKeys } from "./schema"
import { CheckboxWithLabel } from "@/components/checkbox-with-label"
import { LookupFacet } from "@/components/lookup"
import { SearchTerm } from "@/components/search-term"
import { useFilterForm } from "@/hooks/useFilterForm"
import { DivisionAdapter } from "@/modules/masterdata/divisions/ui/lookup/DivisionAdapter"

type Props = {
  value: EmployeeFilterParams
  onChange: (value: EmployeeFilterParams) => void
}

export const EmployeeFilterForm: React.FC<Props> = ({ value, onChange }) => {
  const { params, setField } = useFilterForm<EmployeeFilterParams>(value, onChange, { resetKeys })

  return (
    <div className="flex items-center gap-4">
      <SearchTerm value={params.search_term} onChange={(v) => setField("search_term", v)} />
      <LookupFacet
        adapter={DivisionAdapter}
        value={params.division_ids}
        onChange={(v) => setField("division_ids", v)}
        multiple
      />
      <CheckboxWithLabel
        title="Устгасныг харах эсэх"
        checked={!!params.include_deleted}
        onCheckedChange={(v) => setField("include_deleted", v === true)}
      />
    </div>
  )
}
