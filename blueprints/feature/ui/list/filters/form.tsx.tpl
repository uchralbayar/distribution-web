"use client"

import { __Entity__Constants } from "../../constants"
import { __Entity__FilterParams } from "./schema"
import { resetKeys } from "./utils"
import { CheckboxWithLabel } from "@/components/checkbox-with-label"
import { SearchTerm } from "@/components/search-term"
import { useFilterForm } from "@/hooks/useFilterForm"

type Props = {
  value: __Entity__FilterParams
  onChange: (params: __Entity__FilterParams) => void
}

export function __Entity__FilterForm({ value, onChange }: Props) {
  const { params, setField } = useFilterForm<__Entity__FilterParams>(value, onChange, { resetKeys })
  return (
    <div className="flex items-center gap-4">
      <SearchTerm
        value={params.search_term}
        placeholder={__Entity__Constants.texts.list.filters.searchTerm}
        onChange={(v) => setField("search_term", v)}
      />
      <CheckboxWithLabel
        title={__Entity__Constants.texts.list.filters.includeDeleted}
        checked={!!params.include_deleted}
        onCheckedChange={(v) => setField("include_deleted", v === true)}
      />
    </div>
  )
}

