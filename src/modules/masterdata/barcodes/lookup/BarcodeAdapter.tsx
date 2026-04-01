import { Icons } from "@/components/icons"
import { BaseOption, LookupAdapter, PageResult } from "@/components/lookup"
import api from "@/lib/api"

type BarcodeOption = BaseOption & {
  productSku: string
  productName: string
}

export const BarcodeAdapter: LookupAdapter<BarcodeOption> = {
  key: "barcodes",
  title: "Баркод",
  searchByOptions: [
    { value: "id", label: "Баркод" },
    { value: "sku", label: "Барааны код" },
    { value: "name", label: "Барааны нэр" },
  ],
  defaultSearchMatch: "equals",
  contentWidth: 400,

  async getPage({ cursor, pageSize, searchTerm, searchMatch, searchBy, extra }) {
    const { data } = await api.get<PageResult<BarcodeOption>>("/barcodes/lookup", {
      params: {
        search_term: searchTerm || "",
        search_match: searchMatch || "",
        search_by: searchBy || "",
        cursor,
        page_size: pageSize,
        ...(extra ?? {}),
      },
    })
    return {
      ...data,
      items: data.items.map((item) => ({
        ...item,
        label: `${item.id} - ${item.productSku} ${item.productName}`,
      })),
    }
  },

  async getByIds(ids, extra) {
    if (!ids?.length) return []
    const { data } = await api.post<BarcodeOption[]>("/barcodes/lookup", {
      ids,
      ...(extra ?? {}),
    })
    return data.map((item) => ({ ...item, label: item.id }))
  },

  renderOption(opt) {
    return (
      <div className="flex flex-col">
        <div className="flex items-center justify-between">
          <span className="w-32 shrink-0 truncate" title={opt.productSku}>
            {opt.productSku}
          </span>
          <span className="flex items-center gap-2 truncate" title={opt.id}>
            <span className="tabular-nums">{opt.id}</span>
            <Icons.barcode className="h-4 w-4 text-muted-foreground" />
          </span>
        </div>
        <span className="line-clamp-2 text-xs italic text-muted-foreground" title={opt.productName}>
          {opt.productName}
        </span>
      </div>
    )
  },
}
