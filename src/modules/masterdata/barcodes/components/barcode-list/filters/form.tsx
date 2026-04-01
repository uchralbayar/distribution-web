import { BarcodeFilterParams, resetKeys } from "./schema"
import { CheckboxWithLabel } from "@/components/checkbox-with-label"
import { LookupFacet } from "@/components/lookup"
import { SearchTerm } from "@/components/search-term"
import { useFilterForm } from "@/hooks/useFilterForm"
import { ProductAdapter } from "@/modules/masterdata/products/lookup/ProductAdapter"

type Props = {
  value: BarcodeFilterParams
  onChange: (params: BarcodeFilterParams) => void
}

export const BarcodeFilterForm: React.FC<Props> = ({ value, onChange }) => {
  const { params, setField } = useFilterForm<BarcodeFilterParams>(value, onChange, { resetKeys })

  return (
    <div className="flex items-center gap-4">
      <SearchTerm
        value={params.search_term}
        onChange={(v) => setField("search_term", v)}
        searchMatch={params.search_match}
        onSearchMatchChange={(v) => setField("search_match", v)}
      />
      <LookupFacet
        adapter={ProductAdapter}
        value={params.product_ids}
        onChange={(v) => setField("product_ids", v)}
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
