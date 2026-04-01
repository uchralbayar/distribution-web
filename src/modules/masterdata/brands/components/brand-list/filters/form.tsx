"use client"

import { BrandFilterParams, resetKeys } from "./schema"
import { CheckboxWithLabel } from "@/components/checkbox-with-label"
import { SearchTerm } from "@/components/search-term"
import { useFilterForm } from "@/hooks/useFilterForm"

interface IProps {
  value: BrandFilterParams
  onChange: (params: BrandFilterParams) => void
}

export function BrandFilterForm({ value, onChange }: IProps) {
  const { params, setField } = useFilterForm<BrandFilterParams>(value, onChange, { resetKeys })

  return (
    <div className="flex items-center gap-4">
      <SearchTerm
        value={params.search_term}
        placeholder="Код, нэрээр хайна уу..."
        onChange={(value) => setField("search_term", value)}
      />
      <CheckboxWithLabel
        title="Устгасныг харах эсэх"
        checked={!!params.include_deleted}
        onCheckedChange={(value) => setField("include_deleted", value === true)}
      />
    </div>
  )
}
