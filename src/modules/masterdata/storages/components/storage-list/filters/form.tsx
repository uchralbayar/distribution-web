"use client"

import { StorageFilterParams, resetKeys } from "./schema"
import { CheckboxWithLabel } from "@/components/checkbox-with-label"
import { LookupFacet } from "@/components/lookup"
import { SearchTerm } from "@/components/search-term"
import { useFilterForm } from "@/hooks/useFilterForm"
import { DivisionAdapter } from "@/modules/masterdata/divisions/ui/lookup/DivisionAdapter"

interface IProps {
  value: StorageFilterParams
  onChange: (params: StorageFilterParams) => void
}

export function StorageFilterForm({ value, onChange }: IProps) {
  const { params, setField } = useFilterForm<StorageFilterParams>(value, onChange, { resetKeys })

  return (
    <div className="flex items-center gap-4">
      <SearchTerm
        value={params.search_term}
        placeholder="Код, нэрээр хайна уу..."
        onChange={(value) => setField("search_term", value)}
      />
      <LookupFacet
        adapter={DivisionAdapter}
        value={params.division_ids}
        onChange={(value) => setField("division_ids", value)}
        multiple
      />
      <CheckboxWithLabel
        title="Устгасныг харах эсэх"
        checked={!!params.include_deleted}
        onCheckedChange={(value) => setField("include_deleted", value === true)}
      />
    </div>
  )
}
