"use client"

import { OrderConstants } from "../../constants"
import { OrderFilterParams } from "./schema"
import { resetKeys } from "./utils"
import { CheckboxWithLabel } from "@/components/checkbox-with-label"
import { SearchTerm } from "@/components/search-term"
import { useFilterForm } from "@/hooks/useFilterForm"

type Props = {
  value: OrderFilterParams
  onChange: (params: OrderFilterParams) => void
}

export function OrderFilterForm({ value, onChange }: Props) {
  const { params, setField } = useFilterForm<OrderFilterParams>(value, onChange, { resetKeys })
  return (
    <div className="flex items-center gap-4">
      <SearchTerm
        value={params.search_term}
        placeholder={OrderConstants.texts.list.filters.searchTerm}
        onChange={(v) => setField("search_term", v)}
      />
      <CheckboxWithLabel
        title={OrderConstants.texts.list.filters.includeDeleted}
        checked={!!params.include_deleted}
        onCheckedChange={(v) => setField("include_deleted", v === true)}
      />
    </div>
  )
}
