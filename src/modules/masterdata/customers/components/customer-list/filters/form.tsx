"use client"

import { CustomerFilterParams, resetKeys } from "./schema"
import { CheckboxWithLabel } from "@/components/checkbox-with-label"
import { LookupFacet } from "@/components/lookup"
import { SearchTerm } from "@/components/search-term"
import { useFilterForm } from "@/hooks/useFilterForm"
import { CustomerGroupAdapter } from "@/modules/masterdata/customer-groups/lookup/CustomerGroupAdapter"

type Props = {
  value: CustomerFilterParams
  onChange: (params: CustomerFilterParams) => void
}

export const CustomerFilterForm: React.FC<Props> = ({ value, onChange }) => {
  const { params, setField } = useFilterForm<CustomerFilterParams>(value, onChange, { resetKeys })

  return (
    <div className="flex items-center gap-4">
      <SearchTerm
        value={params.search_term}
        onChange={(v) => setField("search_term", v)}
        searchByOptions={[
          { value: "code", label: "Код" },
          { value: "name", label: "Нэр" },
          { value: "parent_name", label: "Овог" },
          { value: "registry_number", label: "РД" },
          { value: "phone", label: "Утас" },
        ]}
        searchBy={params.search_by}
        onSearchByChange={(v) => setField("search_by", v)}
        searchMatch={params.search_match}
        onSearchMatchChange={(v) => setField("search_match", v)}
      />
      <LookupFacet
        title="Бүлэг"
        adapter={CustomerGroupAdapter}
        value={params.group_ids}
        onChange={(v) => setField("group_ids", v)}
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
