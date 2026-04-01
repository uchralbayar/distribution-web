"use client"

import { TransportConstants } from "../../constants"
import { TransportFilterParams } from "./schema"
import { resetKeys } from "./utils"
import { CheckboxWithLabel } from "@/components/checkbox-with-label"
import { LookupFacet } from "@/components/lookup"
import { SearchTerm } from "@/components/search-term"
import { useFilterForm } from "@/hooks/useFilterForm"
import { DriverAdapter } from "@/modules/masterdata/employees/lookup/DriverAdapter"
import { TransportModelAdapter } from "@/modules/masterdata/transport-models/lookup/TransportModelAdapter"

interface IProps {
  value: TransportFilterParams
  onChange: (params: TransportFilterParams) => void
}

export function TransportFilterForm({ value, onChange }: IProps) {
  const { params, setField } = useFilterForm<TransportFilterParams>(value, onChange, { resetKeys })
  return (
    <div className="flex items-center gap-4">
      <SearchTerm
        value={params.search_term}
        placeholder={TransportConstants.texts.list.filters.searchTerm}
        onChange={(v) => setField("search_term", v)}
      />
      <LookupFacet
        adapter={DriverAdapter}
        value={params.driver_ids}
        onChange={(v) => setField("driver_ids", v)}
        multiple
      />
      <LookupFacet
        adapter={TransportModelAdapter}
        value={params.model_ids}
        onChange={(v) => setField("model_ids", v)}
        multiple
      />
      <CheckboxWithLabel
        title={TransportConstants.texts.list.filters.includeDeleted}
        checked={!!params.include_deleted}
        onCheckedChange={(v) => setField("include_deleted", v === true)}
      />
    </div>
  )
}
