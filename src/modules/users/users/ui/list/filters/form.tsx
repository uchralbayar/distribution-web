import { UserConstants } from "../../constants"
import { UserFilterParams } from "./schema"
import { resetKeys } from "./utils"
import { CheckboxWithLabel } from "@/components/checkbox-with-label"
import { LookupFacet } from "@/components/lookup"
import { SearchTerm } from "@/components/search-term"
import { useFilterForm } from "@/hooks/useFilterForm"
import { DivisionAdapter } from "@/modules/masterdata/divisions/ui/lookup/DivisionAdapter"
import { EmployeeAdapter } from "@/modules/masterdata/employees/lookup/EmployeeAdapter"

type Props = {
  value: UserFilterParams
  onChange: (params: UserFilterParams) => void
}

export function UserFilterForm({ value, onChange }: Props) {
  const { params, setField } = useFilterForm<UserFilterParams>(value, onChange, { resetKeys })
  return (
    <div className="flex items-center gap-4">
      <SearchTerm
        value={params.search_term}
        placeholder={UserConstants.texts.list.filters.searchTerm}
        onChange={(v) => setField("search_term", v)}
      />
      <LookupFacet
        adapter={EmployeeAdapter}
        value={params.employee_ids}
        onChange={(v) => setField("employee_ids", v)}
        multiple
      />
      <LookupFacet
        adapter={DivisionAdapter}
        value={params.division_ids}
        onChange={(v) => setField("division_ids", v)}
        multiple
      />
      <CheckboxWithLabel
        title={UserConstants.texts.list.filters.includeDeleted}
        checked={!!params.include_deleted}
        onCheckedChange={(v) => setField("include_deleted", v === true)}
      />
    </div>
  )
}
