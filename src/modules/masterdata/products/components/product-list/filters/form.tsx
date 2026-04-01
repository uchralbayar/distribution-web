import { ProductFilterParams, resetKeys } from "./schema"
import { CheckboxWithLabel } from "@/components/checkbox-with-label"
import { LookupFacet } from "@/components/lookup"
import { SearchTerm } from "@/components/search-term"
import { useFilterForm } from "@/hooks/useFilterForm"
import { BarcodeAdapter } from "@/modules/masterdata/barcodes/lookup/BarcodeAdapter"
import { BrandAdapter } from "@/modules/masterdata/brands/lookup/BrandAdapter"
import { CustomerAdapter } from "@/modules/masterdata/customers/lookup/CustomerAdapter"
import { ProductCategoryAdapter } from "@/modules/masterdata/product-categories/lookup/ProductCategoryAdapter"
import { ProductGroupAdapter } from "@/modules/masterdata/product-groups/lookup/ProductGroupAdapter"

type Props = {
  value: ProductFilterParams
  onChange: (params: ProductFilterParams) => void
}

export const ProductFilterForm: React.FC<Props> = ({ value, onChange }) => {
  const { params, setField } = useFilterForm<ProductFilterParams>(value, onChange, { resetKeys })

  return (
    <div className="flex flex-wrap items-center gap-4">
      <SearchTerm
        value={params.search_term}
        onChange={(v) => setField("search_term", v)}
        searchByOptions={[
          { value: "sku", label: "Код" },
          { value: "name", label: "Нэр" },
        ]}
        searchBy={params.search_by}
        onSearchByChange={(v) => setField("search_by", v)}
        searchMatch={params.search_match}
        onSearchMatchChange={(v) => setField("search_match", v)}
      />
      <LookupFacet
        title="Бүлэг"
        adapter={ProductGroupAdapter}
        value={params.group_ids}
        onChange={(v) => setField("group_ids", v)}
        multiple
      />
      <LookupFacet
        title="Ангилал"
        adapter={ProductCategoryAdapter}
        value={params.category_ids}
        onChange={(v) => setField("category_ids", v)}
        multiple
      />
      <LookupFacet
        title="Бренд"
        adapter={BrandAdapter}
        value={params.brand_ids}
        onChange={(v) => setField("brand_ids", v)}
        multiple
      />
      <LookupFacet
        title="Бэлтгэн нийлүүлэгч"
        adapter={CustomerAdapter}
        value={params.vendor_ids}
        onChange={(v) => setField("vendor_ids", v)}
        multiple
      />
      <LookupFacet
        title="Баркод"
        adapter={BarcodeAdapter}
        value={params.barcodes}
        onChange={(v) => setField("barcodes", v)}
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
