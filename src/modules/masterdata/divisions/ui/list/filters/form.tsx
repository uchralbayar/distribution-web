"use client"

import { DivisionConstants } from "../../constants"
import { DivisionFilterParams } from "./schema"
import { resetKeys } from "./utils"
import { CheckboxWithLabel } from "@/components/checkbox-with-label"
import { LookupFacet } from "@/components/lookup"
import { SearchTerm } from "@/components/search-term"
import { useFilterForm } from "@/hooks/useFilterForm"
import { CompanyAdapter } from "@/modules/masterdata/companies/lookup/CompanyAdapter"

type Props = {
  value: DivisionFilterParams
  onChange: (params: DivisionFilterParams) => void
}

export function DivisionFilterForm({ value, onChange }: Props) {
  const { params, setField } = useFilterForm<DivisionFilterParams>(value, onChange, { resetKeys })
  return (
    <div className="flex items-center gap-4">
      <SearchTerm
        value={params.search_term}
        placeholder={DivisionConstants.texts.list.filters.searchTerm}
        onChange={(v) => setField("search_term", v)}
      />
      <LookupFacet
        adapter={CompanyAdapter}
        value={params.company_ids}
        onChange={(v) => setField("company_ids", v)}
        multiple
      />
      <CheckboxWithLabel
        title={DivisionConstants.texts.list.filters.includeDeleted}
        checked={!!params.include_deleted}
        onCheckedChange={(v) => setField("include_deleted", v === true)}
      />
    </div>
  )
}
